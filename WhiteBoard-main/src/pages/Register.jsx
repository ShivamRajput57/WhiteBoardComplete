import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { toast } from "react-toastify";
import "./Login.css";

function Register() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
    });
    const [error, setError] = useState("");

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
            const response = await api.post("/register", formData);

            console.log("Registration successful:", response.data);
            toast.success("Registration successful!");
            setTimeout(() => {
                navigate("/login", { state: { allowLogin: true } });
            }, 2000);
        } catch (err) {
            toast.error("Registration failed. Please try again.");
            console.error("Registration failed:", err);
            if (
                err.response &&
                err.response.data &&
                err.response.data.message
            ) {
                setError(err.response.data.message);
            } else {
                setError("Registration failed. Please try again.");
            }
        }
    };

    return (
        <div className="login-page">
            <div className="login-card">
                <h2 className="login-title">Create Account</h2>
                <p className="login-subtitle">
                    Register to start using your whiteboard
                </p>

                {error && (
                    <p className="login-error">
                        <strong>Error:</strong> {error}
                    </p>
                )}

                <form className="login-form" onSubmit={handleSubmit}>
                    <input
                        className="login-input"
                        type="text"
                        name="name"
                        placeholder="Name"
                        value={formData.name}
                        onChange={handleChange}
                    />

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
                        Register
                    </button>
                </form>

                <p className="login-footer-text">
                    Already registered?{" "}
                    <Link
                        className="login-link"
                        to="/login"
                        state={{ allowLogin: true }}
                    >
                        Login
                    </Link>
                </p>
            </div>
        </div>
    );
}

export default Register;
