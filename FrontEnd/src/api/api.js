
import axios from "axios";

const API = axios.create({
  baseURL: "https://e-com-backend-owoq.onrender.com/api",
   withCredentials: true,
});

export default API;
