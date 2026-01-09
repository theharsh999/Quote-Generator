import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3001/api", // BACKEND PORT with /api prefix
  headers: {
    "Content-Type": "application/json"
  }
});

export default API;
