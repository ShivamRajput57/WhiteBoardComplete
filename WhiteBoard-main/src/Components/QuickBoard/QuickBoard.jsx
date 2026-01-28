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

const QuickBoard = ({ showDashboardBtn, eachCanvas }) => {
    if (!eachCanvas) {
        return (
            <BoardProvider>
                <ToolBoxProvider>
                    {showDashboardBtn && <DashboardBtn />}
                    <Board />
                    <ToolBar />
                    <ToolBox />
                </ToolBoxProvider>
            </BoardProvider>
        );
    }
    const { id } = useParams();
    const [currentBoardData, setCurrentBoardData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchCanvasData = async () => {
            try {
                if (id) {
                    const token = localStorage.getItem("token");
                   
                    const response = await api.get(`/canvases/${id}`,{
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

    return (
        <BoardProvider initialElements={currentBoardData.elements}>
            <ToolBoxProvider>
                <DashboardBtn />
                <SaveBtn />
                <Board />
                <ToolBar />
                <ToolBox />
            </ToolBoxProvider>
        </BoardProvider>
    );
};

export default QuickBoard;
