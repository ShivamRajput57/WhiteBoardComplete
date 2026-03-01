import axios from "axios";

const api = axios.create({
  baseURL: "https://whiteboardcomplete.onrender.com", // backend URL
  headers: {
    "Content-Type": "application/json",
  },
});


// Optional: attach token automatically

export default api;
