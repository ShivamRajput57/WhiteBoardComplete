import React from "react";
import AuthContext from "../../Store/AuthContext";
import "./DashBoardBtn.css";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Link } from "react-router-dom";
import { useContext } from "react";

const DashboardBtn = () => {
    const {isAuthenticated} = useContext(AuthContext);
    const navigate = useNavigate();
    let gotToDashboard = () => {
        

        // Implement navigation to dashboard
        if (! isAuthenticated) {
            navigate("/login");
            
        } 
    };
    return (
        <button
            className="DashboardBtn"
            onClick={() => {
               
                gotToDashboard();
            }}
        >
            Dashboard
        </button>
    );
};

export default DashboardBtn;
