import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8082", // backend URL
  headers: {
    "Content-Type": "application/json",
  },
});


// Optional: attach token automatically

export default api;
