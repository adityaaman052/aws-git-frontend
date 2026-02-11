import React, { useState } from "react";
import axios from "axios";
import Navbar from "../Navbar";
import { useNavigate } from "react-router-dom";
const API = import.meta.env.VITE_API_URL;
const CreateRepo = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [visibility, setVisibility] = useState(true);
  const [loading, setLoading] = useState(false);

  const handleCreate = async (e) => {
    e.preventDefault();

    const userId = localStorage.getItem("userId");

    if (!userId) {
      alert("User not logged in");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(`${API}/repo/create`, {
        name: name.trim(),
        description: description.trim(),
        visibility,
        owner: userId.toString(), // 🔥 ensure string id
      });

      const repoId = res.data.repositoryID;

      alert("Repository created!");

      // go to repo page
      navigate(`/repo/${repoId}`);
    } catch (err) {
      console.error("CREATE REPO ERROR:", err.response?.data || err.message);
      alert("Repo creation failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div style={{ padding: "40px", maxWidth: "600px" }}>
        <h2>Create Repository</h2>

        <form onSubmit={handleCreate}>
          <input
            placeholder="Repository name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={{ width: "100%", padding: "8px" }}
          />

          <br /><br />

          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={{ width: "100%", padding: "8px" }}
          />

          <br /><br />

          <label>
            Public:
            <input
              type="checkbox"
              checked={visibility}
              onChange={() => setVisibility(!visibility)}
              style={{ marginLeft: "10px" }}
            />
          </label>

          <br /><br />

          <button type="submit" disabled={loading}>
            {loading ? "Creating..." : "Create Repository"}
          </button>
        </form>
      </div>
    </>
  );
};

export default CreateRepo;
