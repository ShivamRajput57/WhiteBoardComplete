import { useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import AuthContext from "../Store/AuthContext";

import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
let Welcome = ({ logout, navigate }) => {
    return (
        <>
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
        </>
    );
};

let GoBack = ({ navigate }) => {
    return (
        <>
            <h3>You are not logged in.</h3>
            <button
                onClick={() => {
                    navigate("/login");
                }}
            >
                Go to Login
            </button>
            <button onClick={() => navigate("/")}>QuickBoard</button>
        </>
    );
};
function Home() {
    const { isAuthenticated, logout, login } = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
        const userName = localStorage.getItem("user");
        if (userName && !isAuthenticated) {
            login({ name: userName });
        }
    }, [isAuthenticated, login]);

    return (
        <div>
            <h2>Home Page</h2>
            {isAuthenticated ? (
                <Welcome logout={logout} navigate={navigate} />
            ) : (
                <GoBack navigate={navigate} />
            )}
        </div>
    );
}

export default Home;
