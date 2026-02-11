import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import "./profile.css";
import Navbar from "../Navbar";
import { UnderlineNav } from "@primer/react";
import { BookIcon, RepoIcon } from "@primer/octicons-react";
import HeatMapProfile from "./HeatMap";
import { useAuth } from "../../authContext";
const API = import.meta.env.VITE_API_URL;

const Profile = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [userDetails, setUserDetails] = useState({});
  const [repos, setRepos] = useState([]);
  const [isFollowing, setIsFollowing] = useState(false);

  const [showFollowers, setShowFollowers] = useState(false);
  const [showFollowing, setShowFollowing] = useState(false);
  const [listUsers, setListUsers] = useState([]);

  const [starredRepos, setStarredRepos] = useState([]);

  const { setCurrentUser } = useAuth();

  /* ================= FETCH USER + REPOS ================= */
  useEffect(() => {
    const fetchUser = async () => {
      const profileUserId = id || localStorage.getItem("userId");
      if (!profileUserId) return;

      try {
        const res = await axios.get(
          `${API}/userProfile/${profileUserId}`
        );
        setUserDetails(res.data);

        /* FOLLOW STATE CHECK */
        const currentUserId = localStorage.getItem("userId");

        if (
          res.data.followers?.some(
            (f) => f.toString() === currentUserId
          )
        ) {
          setIsFollowing(true);
        } else {
          setIsFollowing(false);
        }

        /* FETCH USER REPOS */
        const repoRes = await axios.get(
          `${API}/repo/user/${profileUserId}`
        );
        setRepos(repoRes.data.repositories || []);

        /* FETCH STARRED REPOS FOR THIS PROFILE USER */
        if (res.data.starRepos && res.data.starRepos.length > 0) {
          const promises = res.data.starRepos.map((rid) =>
            fetch(`${API}/repo/${rid}`).then((r) =>
              r.json()
            )
          );

          const repoData = await Promise.all(promises);

          const cleanRepos = repoData.map((r) =>
            Array.isArray(r) ? r[0] : r
          );

          setStarredRepos(cleanRepos);
        } else {
          setStarredRepos([]);
        }
      } catch (err) {
        console.error("Profile fetch error:", err);
      }
    };

    fetchUser();
  }, [id]);

  /* ================= FOLLOW / UNFOLLOW ================= */
  const handleFollow = async () => {
    const currentUserId = localStorage.getItem("userId");

    const res = await fetch(`${API}/follow`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        currentUserId,
        targetUserId: id,
      }),
    });

    const data = await res.json();
    setIsFollowing(data.following);
  };

  /* ================= OPEN FOLLOW LIST ================= */
  const openList = async (ids, type) => {
    if (!ids || ids.length === 0) return;

    if (type === "followers") setShowFollowers(true);
    if (type === "following") setShowFollowing(true);

    const res = await fetch(`${API}/users/byIds`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ ids }),
    });

    const data = await res.json();
    setListUsers(data);
  };

  return (
    <>
      <Navbar />

      <UnderlineNav aria-label="Repository">
        <UnderlineNav.Item icon={BookIcon} sx={{ color: "white" }}>
          Overview
        </UnderlineNav.Item>

        <UnderlineNav.Item icon={RepoIcon} sx={{ color: "white" }}>
          Repositories
        </UnderlineNav.Item>
      </UnderlineNav>

      {/* LOGOUT (ONLY OWN PROFILE) */}
      {!id && (
        <button
          onClick={() => {
            localStorage.removeItem("token");
            localStorage.removeItem("userId");
            setCurrentUser(null);
            window.location.href = "/auth";
          }}
          style={{ position: "fixed", bottom: 40, right: 40 }}
        >
          Logout
        </button>
      )}

      <div className="profile-page-wrapper">
        {/* ================= USER INFO ================= */}
        <div className="user-profile-section">
          <div className="profile-image"></div>

          <div className="name">
            <h3>{userDetails.username}</h3>
            <p>{userDetails.email}</p>
          </div>

          {/* FOLLOW BUTTON */}
          {id && (
            <button className="follow-btn" onClick={handleFollow}>
              {isFollowing ? "Following" : "Follow"}
            </button>
          )}

          {/* FOLLOW COUNTS */}
          <div className="follower">
            <p
              style={{ cursor: "pointer" }}
              onClick={() =>
                openList(userDetails.followers || [], "followers")
              }
            >
              Followers: {userDetails.followers?.length || 0}
            </p>

            <p
              style={{ cursor: "pointer" }}
              onClick={() =>
                openList(userDetails.followedUsers || [], "following")
              }
            >
              Following: {userDetails.followedUsers?.length || 0}
            </p>

            {/* ⭐ STAR COUNT */}
            <p>⭐ Starred: {starredRepos.length}</p>
          </div>
        </div>

        {/* HEATMAP */}
        <div className="heat-map-section">
          <HeatMapProfile />
        </div>

        {/* ================= USER REPOS ================= */}
        <div style={{ marginTop: "30px", padding: "20px" }}>
          <h3>Repositories</h3>

          {repos.length === 0 && <p>No repositories</p>}

          {repos.map((repo) => (
            <div
              key={repo._id}
              style={{
                border: "1px solid gray",
                padding: "10px",
                marginBottom: "10px",
                cursor: "pointer",
              }}
              onClick={() => navigate(`/repo/${repo._id}`)}
            >
              <h4>{repo.name}</h4>
              <p>{repo.description}</p>
            </div>
          ))}
        </div>

        {/* ================= STARRED REPOS ================= */}
        <div style={{ marginTop: "30px", padding: "20px" }}>
          <h3>⭐ Starred Repositories</h3>

          {starredRepos.length === 0 && <p>No starred repos</p>}

          {starredRepos.map((repo) => (
            <div
              key={repo._id}
              style={{
                border: "1px solid gold",
                padding: "10px",
                marginBottom: "10px",
                cursor: "pointer",
              }}
              onClick={() => navigate(`/repo/${repo._id}`)}
            >
              <h4>{repo.name}</h4>
              <p>{repo.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* FOLLOW LIST POPUP */}
      {(showFollowers || showFollowing) && (
        <div
          style={{
            position: "fixed",
            top: 120,
            left: "40%",
            background: "#111",
            padding: 20,
            borderRadius: 10,
            color: "white",
            zIndex: 999,
          }}
        >
          <h3>{showFollowers ? "Followers" : "Following"}</h3>

          {listUsers.map((u) => (
            <p
              key={u._id}
              style={{ cursor: "pointer" }}
              onClick={() => (window.location.href = `/profile/${u._id}`)}
            >
              {u.username}
            </p>
          ))}

          <button
            onClick={() => {
              setShowFollowers(false);
              setShowFollowing(false);
            }}
          >
            Close
          </button>
        </div>
      )}
    </>
  );
};

export default Profile;
