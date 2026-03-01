import AuthContext from "../../Store/AuthContext";
import BoardContext from "../../Store/Board-context";

import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";

import { useContext } from "react";
import "./SaveBtn.css";
import api from "../../api/axios";
import { toast } from "react-toastify";

const SaveBtn = () => {
    const { isAuthenticated } = useContext(AuthContext);
    const { element } = useContext(BoardContext);
    const navigate = useNavigate();
    const { id } = useParams();

    let gotToDashboard = () => {
        // Implement navigation to dashboard
        if (!isAuthenticated) {
            navigate("/login", { state: { allowLogin: true } });
        }
    };

    const handleSave = async () => {
        // Implement save functionality
        const token = localStorage.getItem("token");
        try {
            if (!id || !isAuthenticated) {
                console.error("No canvas ID found in URL");
                return;
            }
            console.log("Saving canvas with ID:", id);
            await api.put(
                `/canvases/${id}`,
                { elements: element },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                },
            );
            console.log("Canvas saved successfully");
            toast.success("Canvas saved successfully");
        } catch (err) {
            console.error("Error saving canvas:", err);
            toast.error("Failed to save canvas");
        }
    };

    return (
        <button
            className="saveBtn"
            onClick={() => {
                console.log("Save button clicked");
                console.log("current Elements", element);
                //save this element to backend if authenticated
                if (!isAuthenticated) {
                    navigate("/login", { state: { allowLogin: true } });
                    return;
                }
                //API call to save the element
                handleSave();
            }}
        >
            Save
        </button>
    );
};

export default SaveBtn;
