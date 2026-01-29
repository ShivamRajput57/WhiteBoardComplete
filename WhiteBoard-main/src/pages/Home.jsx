import React, { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import AuthContext from "../Store/AuthContext";
import api from "../api/axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./Home.css";

export default function Home() {
    const getCurrentUserId = () => {
        const token = localStorage.getItem("token");
        return token ? JSON.parse(atob(token.split(".")[1])).id : null;
    };

    const { isAuthenticated, login, logout } = useContext(AuthContext);
    const [userId, setUserId] = useState(getCurrentUserId());
    const navigate = useNavigate();
    const [canvases, setCanvases] = useState([]);
    const [newCanvaName, setNewCanvaName] = useState("");
    const [loading, setLoading] = useState(true);
    const handleDelete = async (canvasId) => {
        const token = localStorage.getItem("token");
        try {
            await api.delete(`/canvases/${canvasId}`, {
                headers: { Authorization: token },
            });
            toast.success("Canvas deleted successfully");
            fetchCanvases();
        } catch (err) {
            console.error("Delete canvas failed:", err);
            toast.error(
                err.response?.data?.message || "Failed to delete canvas",
            );
        }
    };

    const fetchCanvases = async () => {
        const token = localStorage.getItem("token");

        if (!token) {
            logout();
            navigate("/");
            return;
        }

        try {
            setLoading(true);

            const res = await api.get("/canvases", {
                headers: { Authorization: token },
            });

            setCanvases(res.data);

            const id = JSON.parse(atob(token.split(".")[1])).id;
            setUserId(id);
        } catch (err) {
            console.error("Failed to fetch canvases:", err);

            if (err.response?.status === 401) {
                toast.info("Session expired. Please login again.");
                logout();
                navigate("/"); //  REDIRECT HERE
            } else {
                toast.error(
                    err.response?.data?.message || "Failed to load canvases",
                );
            }
        } finally {
            setLoading(false);
        }
    };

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
                {
                    canvaName: newCanvaName,
                    ownerName: localStorage.getItem("user"),
                },
                { headers: { Authorization: token } },
            );
            toast.success("New canva created");
            setNewCanvaName("");
            fetchCanvases();
        } catch (err) {
            console.error("Create canva failed:", err);
            toast.error(
                err.response?.data?.message || "Failed to create canva",
            );
        }
    };

    return (
        <div className="home-container">
            <h2>Home Page</h2>

            <div className="welcome-section">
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
                        <button onClick={() => navigate("/login")}>
                            Go to Login
                        </button>

                        <button onClick={() => navigate("/")}>
                            QuickBoard
                        </button>
                    </div>
                )}
            </div>

            {isAuthenticated && (
                <form
                    onSubmit={handleCreateCanva}
                    className="create-canva-form"
                >
                    <input
                        type="text"
                        placeholder="New canva name"
                        value={newCanvaName}
                        onChange={(e) => setNewCanvaName(e.target.value)}
                    />
                    <button type="submit">Create new canva</button>
                </form>
            )}

            {loading ? (
                <p>Loading canvases...</p>
            ) : canvases.length === 0 ? (
                <p>No canvases found.</p>
            ) : (
                <div className="canvases-grid">
                    {canvases.map(
                        (c) => (
                            console.log("Rendering canvas:", c),
                            (
                                <div key={c._id} className="canvas-card">
                                    <h4>{c.canvaName}</h4>
                                    <p>Owner Name: {c.ownerName}</p>
                                    <p>
                                        Created:{" "}
                                        {c.createdAt
                                            ? new Date(
                                                  c.createdAt,
                                              ).toLocaleString()
                                            : "-"}
                                    </p>

                                    <div className="canvas-card-buttons">
                                        <button
                                            onClick={() =>
                                                navigate(`/canvases/${c._id}`)
                                            }
                                        >
                                            Go to canva
                                        </button>
                                        {c.owner === userId && (
                                            <button
                                                className="delteBtn"
                                                onClick={() => {
                                                    handleDelete(c._id);
                                                    console.log(
                                                        "Delete canvas with ID:",
                                                        c._id,
                                                    );
                                                }}
                                            >
                                                Delete
                                            </button>
                                        )}
                                    </div>
                                </div>
                            )
                        ),
                    )}
                </div>
            )}
        </div>
    );
}
