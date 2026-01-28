import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthContext  from "../Store/AuthContext";
import api from "../api/axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";
function Login() {
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const { login , isAuthenticated , logout } = useContext(AuthContext);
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
        <div>
            <h2>Login</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                />
                <br />
                <br />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                />
                <br />
                <br />

                <button type="submit">Login</button>
            </form>

            <p>
                No account? <Link to="/register">Register</Link>
            </p>
        </div>
    );
}

export default Login;
