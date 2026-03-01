import React, { useEffect, useState, useContext, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import io from "socket.io-client";
import AuthContext from "../Store/AuthContext";
import api from "../api/axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./Home.css";

// Initialize socket connection
const SOCKET_URL =
    import.meta.env.VITE_API_URL || "https://whiteboardcomplete.onrender.com";

const socket = io(SOCKET_URL, {
    reconnection: true,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 5000,
    reconnectionAttempts: 5,
});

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

    // ✅ NEW: States for Sharing
    const [shareEmail, setShareEmail] = useState("");
    const [sharingCanvasId, setSharingCanvasId] = useState(null);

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

    const fetchCanvases = useCallback(async () => {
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
                navigate("/");
            } else {
                toast.error(
                    err.response?.data?.message || "Failed to load canvases",
                );
            }
        } finally {
            setLoading(false);
        }
    }, [logout, navigate]);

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

    // ✅ NEW: Share Canvas Function
    const handleShareCanvas = async (canvasId) => {
        const token = localStorage.getItem("token");

        if (!shareEmail.trim()) {
            toast.warning("Please enter an email");
            return;
        }

        try {
            await api.put(
                `/canvases/share/${canvasId}`,
                { sharedWithEmail: shareEmail },
                { headers: { Authorization: token } },
            );

            toast.success("Canvas shared successfully");
            setShareEmail("");
            setSharingCanvasId(null);
        } catch (err) {
            console.error("Share failed:", err);
            toast.error(
                err.response?.data?.message || "Failed to share canvas",
            );
        }
    };
    useEffect(() => {
        const handleCanvasShared = (data) => {
            console.log("Canvas shared event received:", data);
            fetchCanvases();
        };

        socket.on("canvasShared", handleCanvasShared);

        return () => {
            socket.off("canvasShared", handleCanvasShared);
        };
    }, [fetchCanvases]);

    return (
        <div className="home-container">
            <div className="home-header">
                <span className="home-badge">Whiteboard Workspace</span>
                <h2 className="home-title">Dashboard</h2>
                <p className="home-subtitle">
                    Manage, open, and share your canvases
                </p>
            </div>
            <div className="home-top-grid">
                <div className="welcome-section">
                    {isAuthenticated ? (
                        <div className="welcome-card welcome-auth-card">
                            <div className="welcome-copy">
                                <p className="welcome-label">Welcome back</p>
                                <h3 className="welcome-title">
                                    {localStorage.getItem("user")}
                                </h3>
                            </div>
                            <button
                                className="btn btn-danger"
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
                        <div className="welcome-card">
                            <h3 className="welcome-title">
                                You are not logged in.
                            </h3>
                            <button
                                className="btn btn-primary"
                                onClick={() =>
                                    navigate("/login", {
                                        state: { allowLogin: true },
                                    })
                                }
                            >
                                Go to Login
                            </button>

                            <button
                                className="btn btn-secondary"
                                onClick={() => navigate("/")}
                            >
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
                        <p className="form-title">Create New Canva</p>
                        <input
                            className="text-input"
                            type="text"
                            placeholder="New canva name"
                            value={newCanvaName}
                            onChange={(e) => setNewCanvaName(e.target.value)}
                        />
                        <button className="btn btn-primary" type="submit">
                            Create new canva
                        </button>
                    </form>
                )}
            </div>

            {loading ? (
                <p className="status-text">Loading canvases...</p>
            ) : canvases.length === 0 ? (
                <p className="status-text">No canvases found.</p>
            ) : (
                <div className="canvases-grid">
                    {canvases.map((c) => (
                        <div key={c._id} className="canvas-card">
                            <h4 className="canvas-title">{c.canvaName}</h4>
                            <p className="canvas-meta">
                                Owner Name: {c.ownerName}
                            </p>
                            <p className="canvas-meta">
                                Created:{" "}
                                {c.createdAt
                                    ? new Date(c.createdAt).toLocaleString()
                                    : "-"}
                            </p>

                            <div className="canvas-card-buttons">
                                <button
                                    className="btn btn-primary"
                                    onClick={() =>
                                        navigate(`/canvases/${c._id}`)
                                    }
                                >
                                    Go to canva
                                </button>

                                {c.owner === userId && (
                                    <button
                                        className="delteBtn"
                                        onClick={() => handleDelete(c._id)}
                                    >
                                        Delete
                                    </button>
                                )}

                                {/* ✅ SHARE BUTTON */}
                                <button
                                    className="btn btn-secondary"
                                    onClick={() => {
                                        setSharingCanvasId(c._id);
                                        setShareEmail("");
                                    }}
                                >
                                    Share
                                </button>
                            </div>

                            {/* ✅ EMAIL INPUT (SHOW ONLY WHEN SHARE CLICKED) */}
                            {sharingCanvasId === c._id && (
                                <div className="share-box">
                                    <input
                                        className="text-input"
                                        type="email"
                                        placeholder="Enter email"
                                        value={shareEmail}
                                        onChange={(e) =>
                                            setShareEmail(e.target.value)
                                        }
                                    />

                                    <button
                                        className="btn btn-primary"
                                        onClick={() => handleShareCanvas(c._id)}
                                    >
                                        Send
                                    </button>

                                    <button
                                        className="btn btn-ghost"
                                        onClick={() => setSharingCanvasId(null)}
                                    >
                                        Cancel
                                    </button>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
