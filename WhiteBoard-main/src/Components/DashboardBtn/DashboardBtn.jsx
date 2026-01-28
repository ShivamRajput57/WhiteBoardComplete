
import AuthContext from "../../Store/AuthContext";
import "./DashBoardBtn.css";
import { useNavigate } from "react-router-dom";

import "react-toastify/dist/ReactToastify.css";

import { useContext } from "react";

const DashboardBtn = () => {
    const {isAuthenticated} = useContext(AuthContext);
    const navigate = useNavigate();
    let gotToDashboard = () => {
        

        // Implement navigation to dashboard
        if (! isAuthenticated) {
            navigate("/login");
            return;
            
        }
        navigate("/home"); 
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
