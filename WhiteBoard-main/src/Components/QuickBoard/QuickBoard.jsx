import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Board from "../Board/Board";
import BoardProvider from "../BoardProvider";
import ToolBar from "../ToolBar/ToolBar";
import ToolBox from "../ToolBox/ToolBox";
import ToolBoxProvider from "../ToolBoxProvider";
import DashboardBtn from "../DashboardBtn/DashboardBtn";
import SaveBtn from "../SaveBtn/SaveBtn";
import api from "../../api/axios";
import "./QuickBoard.css";

import { io } from "socket.io-client";

const SOCKET_URL =
    import.meta.env.VITE_API_URL || "https://whiteboardcomplete.onrender.com";

const socket = io(SOCKET_URL, {
    reconnection: true,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 5000,
    reconnectionAttempts: 5,
});

const QuickBoard = ({ showDashboardBtn, eachCanvas }) => {
    if (!eachCanvas) {
        return (
            <BoardProvider socket={null} canvasId={null} isRealtime={false}>
                <ToolBoxProvider>
                    {showDashboardBtn && (
                        <div className="canvas-top-actions">
                            <div className="board-mode-indicator">
                                QuickBoard
                            </div>
                            <DashboardBtn />
                        </div>
                    )}
                    <Board />
                    <ToolBar />
                    <ToolBox />
                </ToolBoxProvider>
            </BoardProvider>
        );
    }
    const { id } = useParams();
    const canvasId = id;
    const [currentBoardData, setCurrentBoardData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        // 🔥 JOIN ROOM WHEN USER OPENS CANVAS
        socket.emit("joinCanvasRoom", canvasId);

        return () => {
            // 🔥 LEAVE ROOM WHEN USER LEAVES PAGE
            socket.emit("leaveCanvasRoom", canvasId);
        };
    }, [canvasId]);

    useEffect(() => {
        const fetchCanvasData = async () => {
            try {
                if (id) {
                    const token = localStorage.getItem("token");

                    const response = await api.get(`/canvases/${id}`, {
                        headers: { Authorization: token },
                    });
                    setCurrentBoardData(response.data);
                    console.log("Current Board Data:", response.data);
                }
            } catch (err) {
                setError(err.message);
                console.error("Error fetching canvas:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchCanvasData();
    }, [id]);

    if (loading) return <div>Loading canvas...</div>;
    if (error) return <div>Error loading canvas: {error}</div>;
    console.log("Rendering QuickBoard with data:", currentBoardData.elements);

    console.log("eachCanvas", eachCanvas);
    return (
        <BoardProvider
            socket={socket}
            canvasId={canvasId}
            initialElements={currentBoardData.elements}
            isRealtime={true}
        >
            <ToolBoxProvider>
                <div className="canvas-top-actions">
                    <div className="board-mode-indicator">
                        Board: {canvasId}
                    </div>
                    <div className="autosave-indicator">Auto save is on</div>
                    <DashboardBtn />
                    <SaveBtn />
                </div>
                <Board />
                <ToolBar />
                <ToolBox />
            </ToolBoxProvider>
        </BoardProvider>
    );
};

export default QuickBoard;
