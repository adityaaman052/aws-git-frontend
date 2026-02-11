// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import Navbar from "../Navbar";
// import axios from "axios";

// const RepoPage = () => {
//   const { id } = useParams();

//   const [repo, setRepo] = useState(null);
//   const [filePath, setFilePath] = useState("");
//   const [commitMsg, setCommitMsg] = useState("");

//   const [starred, setStarred] = useState(false);
//   const [starCount, setStarCount] = useState(0);
//   const [isOwner, setIsOwner] = useState(false);

//   /* ================= FETCH REPO ================= */
//   useEffect(() => {
//   const fetchRepo = async () => {
//     try {
//       const res = await fetch(`http://localhost:3000/repo/${id}`);
//       const data = await res.json();

//       const repoData = Array.isArray(data) ? data[0] : data;
//       setRepo(repoData);

//       const userId = localStorage.getItem("userId");

//       /* ⭐ STAR */
//       const starsArray = repoData?.stars || [];
//       setStarCount(starsArray.length);

//       const starIds = starsArray.map((s) => s.toString());
//       setStarred(starIds.includes(userId));

//       /* 👑 OWNER CHECK (FIXED) */
//      /* OWNER CHECK */
// let ownerId = null;

// if (repoData.owner && typeof repoData.owner === "object") {
//   ownerId = repoData.owner._id;
// } else {
//   ownerId = repoData.owner;
// }

// console.log("OWNER:", ownerId);
// console.log("USER:", userId);

// if (ownerId && ownerId.toString() === userId.toString()) {
//   setIsOwner(true);
// } else {
//   setIsOwner(false);
// }


//     } catch (err) {
//       console.error("Repo fetch error:", err);
//     }
//   };

//   fetchRepo();
// }, [id]);


//   /* ================= STAR ================= */
// const toggleStar = async () => {
//   const userId = localStorage.getItem("userId");
  
//   console.log("🌟 Frontend: Calling star API"); // ✅ ADD
//   console.log("🌟 RepoId:", id); // ✅ ADD
//   console.log("🌟 UserId:", userId); // ✅ ADD

//   try {
//     const res = await fetch("http://localhost:3000/repo/star", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({
//         repoId: id,
//         userId,
//       }),
//     });

//     console.log("🌟 Response status:", res.status); // ✅ ADD
//     console.log("🌟 Response ok:", res.ok); // ✅ ADD

//     if (!res.ok) {
//       const errorText = await res.text(); // ✅ CHANGED
//       console.log("🌟 Error response:", errorText); // ✅ ADD
//       throw new Error(`HTTP error! status: ${res.status}`);
//     }

//     const data = await res.json();
//     console.log("🌟 Response data:", data); // ✅ ADD
    
//     setStarred(data.starred);
//     setStarCount(data.count);
    
//     console.log("🌟 State updated - starred:", data.starred, "count:", data.count); // ✅ ADD
//   } catch (err) {
//     console.error("Star error:", err);
//     alert("Failed to star repository");
//   }
// };




      

//   /* ================= GIT COMMANDS ================= */
// /* ================= GIT COMMANDS ================= */
// const handleAdd = async () => {
//   try {
//     await axios.post("http://localhost:3000/git/add", { filePath }); // ✅ Changed
//     alert("File staged");
//   } catch (err) {
//     console.error(err);
//     alert("Add failed");
//   }
// };

// const handleCommit = async () => {
//   try {
//     await axios.post("http://localhost:3000/git/commit", { // ✅ Changed
//       message: commitMsg,
//     });
//     alert("Committed");
//   } catch (err) {
//     console.error(err);
//     alert("Commit failed");
//   }
// };

// const handlePush = async () => {
//   try {
//     await axios.post("http://localhost:3000/git/push"); // ✅ Changed
//     alert("Pushed to S3");
//   } catch (err) {
//     console.error(err);
//     alert("Push failed");
//   }
// };

//   if (!repo) return <div style={{ padding: "40px" }}>Loading...</div>;

//   return (
//     <>
//       <Navbar />

//       <div style={{ padding: "40px" }}>
//         <h2>{repo.name}</h2>
//         <p>{repo.description}</p>

//         {/* ⭐ STAR BUTTON */}
//         <button
//           onClick={toggleStar}
//           style={{
//             padding: "6px 14px",
//             marginBottom: "20px",
//             fontSize: "16px",
//           }}
//         >
//           {starred ? "★ Starred" : "☆ Star"} ({starCount})
//         </button>

//         <hr />

//         {/* 👑 ONLY OWNER CAN EDIT */}
//         {isOwner && (
//           <>
//             <h3>Add File</h3>
//             <input
//               placeholder="file path"
//               value={filePath}
//               onChange={(e) => setFilePath(e.target.value)}
//             />
//             <button onClick={handleAdd}>Add</button>

//             <hr />

//             <h3>Commit</h3>
//             <input
//               placeholder="commit message"
//               value={commitMsg}
//               onChange={(e) => setCommitMsg(e.target.value)}
//             />
//             <button onClick={handleCommit}>Commit</button>

//             <hr />

//             <button onClick={handlePush}>Push to S3</button>
//           </>
//         )}

//         {/* 👀 VIEW ONLY */}
//         {!isOwner && (
//           <div style={{ marginTop: "20px", color: "gray" }}>
//             You can only view this repository.
//           </div>
//         )}
//       </div>
//     </>
//   );
// };

// export default RepoPage;
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../Navbar";
import axios from "axios";
import "./repoPage.css"; // ✅ You'll need to create this
const API= import.meta.env.VITE_API_URL;
const RepoPage = () => {
  const { id } = useParams();

  const [repo, setRepo] = useState(null);
  const [filePath, setFilePath] = useState("");
  const [commitMsg, setCommitMsg] = useState("");

  const [starred, setStarred] = useState(false);
  const [starCount, setStarCount] = useState(0);
  const [isOwner, setIsOwner] = useState(false);

  // ✅ NEW - File viewing states
  const [files, setFiles] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [fileContent, setFileContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("files"); // "files" or "actions"

  /* ================= FETCH REPO ================= */
  useEffect(() => {
    const fetchRepo = async () => {
      try {
        const res = await fetch(`${API}/repo/${id}`);
        const data = await res.json();

        const repoData = Array.isArray(data) ? data[0] : data;
        setRepo(repoData);

        const userId = localStorage.getItem("userId");

        /* ⭐ STAR */
        const starsArray = repoData?.stars || [];
        setStarCount(starsArray.length);

        const starIds = starsArray.map((s) => s.toString());
        setStarred(starIds.includes(userId));

        /* 👑 OWNER CHECK */
        let ownerId = null;

        if (repoData.owner && typeof repoData.owner === "object") {
          ownerId = repoData.owner._id;
        } else {
          ownerId = repoData.owner;
        }

        if (ownerId && ownerId.toString() === userId.toString()) {
          setIsOwner(true);
        } else {
          setIsOwner(false);
        }
      } catch (err) {
        console.error("Repo fetch error:", err);
      }
    };

    fetchRepo();
  }, [id]);

  /* ================= FETCH FILES (LATEST COMMIT) ================= */
  useEffect(() => {
    const fetchFiles = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${API}/repo/${id}/latest`);
        
        if (res.data.files && res.data.files.length > 0) {
          setFiles(res.data.files);
        } else {
          setFiles([]);
        }
      } catch (err) {
        console.error("Error fetching files:", err);
        setFiles([]);
      } finally {
        setLoading(false);
      }
    };

    fetchFiles();
  }, [id]);

  /* ================= VIEW FILE CONTENT ================= */
  const viewFile = async (file) => {
    try {
      setLoading(true);
      setSelectedFile(file);

      const res = await axios.get(
        `${API}/repo/${id}/file?filePath=${file.path}`
      );

      setFileContent(res.data.content);
    } catch (err) {
      console.error("Error fetching file content:", err);
      alert("Failed to load file");
    } finally {
      setLoading(false);
    }
  };

  /* ================= STAR ================= */
  const toggleStar = async () => {
    const userId = localStorage.getItem("userId");

    try {
      const res = await fetch(`${API}/repo/star`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          repoId: id,
          userId,
        }),
      });

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      const data = await res.json();

      setStarred(data.starred);
      setStarCount(data.count);
    } catch (err) {
      console.error("Star error:", err);
      alert("Failed to star repository");
    }
  };

  /* ================= GIT COMMANDS ================= */
  const handleAdd = async () => {
    try {
      await axios.post(`${API}/git/add`, { filePath });
      alert("File staged");
    } catch (err) {
      console.error(err);
      alert("Add failed");
    }
  };

  const handleCommit = async () => {
    try {
      await axios.post(`${API}/git/commit`, {
        message: commitMsg,
      });
      alert("Committed");
      
      // ✅ Refresh files after commit
      const res = await axios.get(`${API}/repo/${id}/latest`);
      if (res.data.files && res.data.files.length > 0) {
        setFiles(res.data.files);
      }
    } catch (err) {
      console.error(err);
      alert("Commit failed");
    }
  };

  const handlePush = async () => {
    try {
      await axios.post(`${API}/git/push`);
      alert("Pushed to S3");
    } catch (err) {
      console.error(err);
      alert("Push failed");
    }
  };

  if (!repo) return <div style={{ padding: "40px" }}>Loading...</div>;

  return (
    <>
      <Navbar />

      <div className="repo-page-container">
        {/* ================= REPO HEADER ================= */}
        <div className="repo-header">
          <h2>{repo.name}</h2>
          <p>{repo.description}</p>

          {/* ⭐ STAR BUTTON */}
          <button onClick={toggleStar} className="star-button">
            {starred ? "★ Starred" : "☆ Star"} ({starCount})
          </button>
        </div>

        <hr />

        {/* ================= TABS ================= */}
        <div className="tabs">
          <button
            className={activeTab === "files" ? "active" : ""}
            onClick={() => setActiveTab("files")}
          >
            📁 Files
          </button>
          {isOwner && (
            <button
              className={activeTab === "actions" ? "active" : ""}
              onClick={() => setActiveTab("actions")}
            >
              ⚙️ Actions
            </button>
          )}
        </div>

        {/* ================= FILES TAB ================= */}
        {activeTab === "files" && (
          <div className="files-section">
            <div className="file-browser">
              <h3>Repository Files</h3>

              {loading && <p>Loading files...</p>}

              {!loading && files.length === 0 && (
                <p className="no-files">
                  No files yet. {isOwner && "Push your first commit!"}
                </p>
              )}

              {!loading && files.length > 0 && (
                <div className="file-list">
                  {files.map((file, idx) => (
                    <div
                      key={idx}
                      className={`file-item ${
                        selectedFile?.name === file.name ? "selected" : ""
                      }`}
                      onClick={() => viewFile(file)}
                    >
                      <span className="file-icon">📄</span>
                      <span className="file-name">{file.name}</span>
                      <span className="file-size">
                        {(file.size / 1024).toFixed(2)} KB
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* ================= FILE VIEWER ================= */}
            {selectedFile && (
              <div className="file-viewer">
                <div className="file-viewer-header">
                  <h4>{selectedFile.name}</h4>
                  <button onClick={() => setSelectedFile(null)}>✕ Close</button>
                </div>

                {loading && <p>Loading file content...</p>}

                {!loading && (
                  <pre className="code-block">
                    <code>{fileContent}</code>
                  </pre>
                )}
              </div>
            )}
          </div>
        )}

        {/* ================= ACTIONS TAB (OWNER ONLY) ================= */}
        {activeTab === "actions" && isOwner && (
          <div className="actions-section">
            <h3>Repository Actions</h3>

            <div className="action-card">
              <h4>Add File</h4>
              <input
                placeholder="File path (e.g., ./myfile.js)"
                value={filePath}
                onChange={(e) => setFilePath(e.target.value)}
              />
              <button onClick={handleAdd}>Add to Staging</button>
            </div>

            <div className="action-card">
              <h4>Commit Changes</h4>
              <input
                placeholder="Commit message"
                value={commitMsg}
                onChange={(e) => setCommitMsg(e.target.value)}
              />
              <button onClick={handleCommit}>Commit</button>
            </div>

            <div className="action-card">
              <h4>Push to S3</h4>
              <button onClick={handlePush}>Push All Commits</button>
            </div>
          </div>
        )}

        {/* ================= VIEW ONLY MESSAGE ================= */}
        {!isOwner && (
          <div className="view-only-message">
            👀 You're viewing this repository in read-only mode
          </div>
        )}
      </div>
    </>
  );
};

export default RepoPage;