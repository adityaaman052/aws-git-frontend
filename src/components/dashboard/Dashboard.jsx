import React, { useState, useEffect } from "react";
import "./dashboard.css";
import Navbar from "../Navbar";
const API = import.meta.env.VITE_API_URL;

const Dashboard = () => {
  const [repositories, setRepositories] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestedRepositories, setSuggestedRepositories] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [userResults, setUserResults] = useState([]);

  // fetch repos
  useEffect(() => {
    const userId = localStorage.getItem("userId");
    const fetchRepositories = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/repo/user/${userId}`
        );
        const data = await response.json();
        setRepositories(data.repositories || []);
        setSearchResults(data.repositories || []);
      } catch (err) {
        console.error("Error fetching repos:", err);
      }
    };

    const fetchSuggestedRepositories = async () => {
      try {
        const response = await fetch(`${API}/repo/all`);
        const data = await response.json();
        setSuggestedRepositories(data || []);
      } catch (err) {
        console.error("Error fetching suggested repos:", err);
      }
    };

    fetchRepositories();
    fetchSuggestedRepositories();
  }, []);

  // search repos + users
  useEffect(() => {
    const search = async () => {
      if (searchQuery === "") {
        setSearchResults(repositories);
        setUserResults([]);
        return;
      }

      // repo search
      const filteredRepo = repositories.filter((repo) =>
        repo.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setSearchResults(filteredRepo);

      // user search
      try {
        const res = await fetch(
          `${API}/users/search?username=${searchQuery}`
        );
        const data = await res.json();
        setUserResults(data || []);
      } catch (err) {
        console.error(err);
      }
    };

    search();
  }, [searchQuery, repositories]);

  return (
    <>
      <Navbar />

      <section id="dashboard">
        {/* LEFT */}
        <aside>
          <h3>Suggested Repositories</h3>
          {suggestedRepositories.map((repo) => (
            <div key={repo._id}>
              <h4>{repo.name}</h4>
              <p>{repo.description}</p>
            </div>
          ))}
        </aside>

        {/* CENTER */}
        <main>
          <h2>Your Repositories</h2>

          <div id="search">
            <input
              type="text"
              placeholder="Search repos or users..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* REPO RESULTS */}
          <h3>Repositories</h3>
          {searchResults.map((repo) => (
  <div
    key={repo._id}
    style={{ cursor: "pointer" }}
    onClick={() => (window.location.href = `/repo/${repo._id}`)}
  >
    <h4>{repo.name}</h4>
    <p>{repo.description}</p>
  </div>
))}


          {/* USER RESULTS */}
          {userResults.length > 0 && <h3>Users</h3>}
          {userResults.map((user) => (
            <div
              key={user._id}
              style={{ cursor: "pointer" }}
              onClick={() => (window.location.href = `/profile/${user._id}`)}
            >
              <p>{user.username}</p>
            </div>
          ))}
        </main>

        {/* RIGHT */}
        <aside>
          <h3>Upcoming Events</h3>
          <ul>
            <li>Tech Conference - Dec 15</li>
            <li>Developer Meetup - Dec 25</li>
            <li>React Summit - Jan 5</li>
          </ul>
        </aside>
      </section>
    </>
  );
};

export default Dashboard;
