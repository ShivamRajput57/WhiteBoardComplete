import { useContext } from "react";
import { Routes, Route, Link, Navigate } from "react-router-dom";

import Board from "./Components/Board/Board";
import BoardProvider from "./Components/BoardProvider";
import ToolBar from "./Components/ToolBar/ToolBar";
import ToolBox from "./Components/ToolBox/ToolBox";
import ToolBoxProvider from "./Components/ToolBoxProvider";
import AuthContext from "./Store/AuthContext";

import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Home from "./pages/Home.jsx";
import DashboardBtn from "./Components/DashboardBtn/DashboardBtn.jsx";

function App() {
    let { isAuthenticated } = useContext(AuthContext);
    console.log("Is Authenticated:", isAuthenticated);
    return (
        <>
            <Routes>
                <Route path="/home" element={ isAuthenticated ? <Home /> : <Navigate to="/" replace />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route
                    path="/"
                    element={
                        ! isAuthenticated ? (
                            <BoardProvider>
                                <ToolBoxProvider>
                                    <DashboardBtn />
                                    <Board />
                                    <ToolBar />
                                    <ToolBox />
                                </ToolBoxProvider>
                            </BoardProvider>
                        ) : (
                            <Navigate to="/home" replace />
                        )
                    }
                />
            </Routes>
        </>
    );
}

export default App;
