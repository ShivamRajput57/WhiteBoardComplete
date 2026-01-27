import React, { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import AuthContext from "../Store/AuthContext";
import api from "../api/axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Home() {
  const fetchCanvases = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      setLoading(false);
      toast.info("Not authenticated. Please login.");
      return;
    }

    try {
      setLoading(true);
      const res = await api.get("/canvases", {
        headers: { Authorization: token },
      });
      setCanvases(res.data);
    } catch (err) {
      console.error("Failed to fetch canvases:", err);
      toast.error(err.response?.data?.message || "Failed to load canvases");
    } finally {
      setLoading(false);
    }
  };
  const { isAuthenticated, login, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [canvases, setCanvases] = useState([]);
  const [newCanvaName, setNewCanvaName] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userName = localStorage.getItem("user");
    if (userName && !isAuthenticated) login({ name: userName });

    fetchCanvases();
  }, [isAuthenticated, login]);

    const handleCreateCanva = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    if (!newCanvaName.trim()) {
      toast.warning("Please enter a canva name");
      return;
    }
    try {
      await api.post(
        "/canvases",
        { canvaName: newCanvaName , ownerName: localStorage.getItem("user")},
        { headers: { Authorization: token } }
      );
      toast.success("New canva created");
      setNewCanvaName("");
      fetchCanvases();
    } catch (err) {
      console.error("Create canva failed:", err);
      toast.error(err.response?.data?.message || "Failed to create canva");
    }
  };

  return (
    <div style={{ padding: 16 }}>
      <h2>Home Page</h2>

      <div style={{ marginBottom: 16 }}>
        {isAuthenticated ? (
          <div>
            <h3>Welcome, {localStorage.getItem("user")}</h3>
            <button
              onClick={() => {
                logout();
                toast.info("Logged out successfully.");
                navigate("/");
              }}
            >
              Logout
            </button>
          </div>
        ) : (
          <div>
            <h3>You are not logged in.</h3>
            <button onClick={() => navigate("/login")}>Go to Login</button>
            <button onClick={() => navigate("/")}>QuickBoard</button>
          </div>
        )}
      </div>

            {isAuthenticated && (
        <form
          onSubmit={handleCreateCanva}
          style={{
            marginBottom: 20,
            padding: 12,
            border: "1px solid #ddd",
            borderRadius: 8,
            maxWidth: 400,
          }}
        >
          <input
            type="text"
            placeholder="New canva name"
            value={newCanvaName}
            onChange={(e) => setNewCanvaName(e.target.value)}
            style={{ padding: 6, width: "100%", marginBottom: 8 }}
          />
          <button type="submit">Create new canva</button>
        </form>
      )}

      {loading ? (
        <p>Loading canvases...</p>
      ) : canvases.length === 0 ? (
        <p>No canvases found.</p>
      ) : (
        <div
          style={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
            gap: 16,
            alignItems: "stretch",
          }}
        >
          {canvases.map((c) => (
            <div
              key={c._id}
              style={{
                border: "1px solid #ddd",
                padding: 12,
                borderRadius: 8,
                boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
              }}
            >
              <h4 style={{ margin: 0 }}>{c.canvaName}</h4>
              <p style={{ margin: "6px 0 0 0", fontSize: 12 }}>Owner Name: {c.ownerName}</p>
              <p style={{ margin: "6px 0 0 0", fontSize: 12 }}>
                Created: {c.createdAt ? new Date(c.createdAt).toLocaleString() : "-"}
              </p>

              <div style={{ marginTop: 8 }}>
                <button onClick={() => navigate(`/canvases/${c._id}`)}>Go to canva</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
