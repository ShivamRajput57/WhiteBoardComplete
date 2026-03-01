import { useContext } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";

import AuthContext from "./Store/AuthContext";

import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Home from "./pages/Home.jsx";
import QuickBoard from "./Components/QuickBoard/QuickBoard.jsx";

function App() {
    let { isAuthenticated } = useContext(AuthContext);
    const location = useLocation();
    const allowLoginPage =
        !isAuthenticated &&
        (location.state?.fromDashboard === true ||
            location.state?.allowLogin === true);

    console.log("Is Authenticated:", isAuthenticated);
    return (
        <>
            <Routes>
                <Route
                    path="/home"
                    element={
                        isAuthenticated ? <Home /> : <Navigate to="/" replace />
                    }
                />
                <Route
                    path="/login"
                    element={
                        allowLoginPage ? <Login /> : <Navigate to="/" replace />
                    }
                />
                <Route
                    path="/register"
                    element={
                        !isAuthenticated ? (
                            <Register />
                        ) : (
                            <Navigate to="/home" replace />
                        )
                    }
                />
                <Route
                    path="/"
                    element={
                        !isAuthenticated ? (
                            <QuickBoard showDashboardBtn={true} />
                        ) : (
                            <Navigate to="/home" replace />
                        )
                    }
                />
                <Route
                    path="/canvases/:id"
                    element={
                        isAuthenticated ? (
                            <QuickBoard
                                showDashboardBtn={true}
                                eachCanvas={true}
                            />
                        ) : (
                            <Navigate to="/" replace />
                        )
                    }
                />
                <Route
                    path="*"
                    element={
                        !isAuthenticated ? (
                            <Navigate to="/" replace />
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
