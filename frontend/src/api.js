import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api", 
});

export const logActivity = (activity) => API.post("/activity", activity);
export const getSummary = () => API.get("/summary");
export const getReminder = () => API.get("/reminder");
export const sendChat = (message) => API.post("/chat", { message });
