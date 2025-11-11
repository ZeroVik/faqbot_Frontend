import axios from "axios";

const API_BASE = "http://127.0.0.1:8000";

export const askQuestion = async (question: string) => {
    try {
        const res = await axios.post(`${API_BASE}/faq/ask`, { question });
        return res.data;
    } catch (err: any) {
        return { error: err.message || "Failed to connect to backend" };
    }
};
