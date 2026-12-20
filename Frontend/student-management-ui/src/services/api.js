
import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:5074/api",
});

export default api;
