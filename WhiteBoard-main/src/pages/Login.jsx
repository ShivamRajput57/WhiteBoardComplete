import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthContext from "../Store/AuthContext";
import api from "../api/axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";
import "./Login.css";
function Login() {
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const { login, isAuthenticated, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async function (e) {
        e.preventDefault();
        try {
            const res = await api.post("/login", formData);
            console.log("Login successful:", res.data);
            localStorage.setItem("token", res.data.token);
            localStorage.setItem("user", res.data.user.name);
            login(res.data.user);
            console.log("User logged in:", res.data.user);
            console.log("isAuthenticated after login:", isAuthenticated);

            toast.success("Login successful!");
            navigate("/home");
        } catch (err) {
            toast.error("Login failed. Please try again.");

            console.error("Login failed:", err);
        }
    };

    return (
        <div className="login-page">
            <div className="login-card">
                <h2 className="login-title">Welcome Back</h2>
                <p className="login-subtitle">
                    Login to continue to your dashboard
                </p>

                <form className="login-form" onSubmit={handleSubmit}>
                    <input
                        className="login-input"
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleChange}
                    />

                    <input
                        className="login-input"
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                    />

                    <button className="login-button" type="submit">
                        Login
                    </button>
                </form>

                <p className="login-footer-text">
                    No account?{" "}
                    <Link className="login-link" to="/register">
                        Register
                    </Link>
                </p>
            </div>
        </div>
    );
}

export default Login;
