
import axios from "axios";

const API_URL = "http://localhost:5000/api/students";

// Create Axios instance
const api = axios.create({
    baseURL: API_URL
});

// Automatically attach JWT token
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

// Get all students
export const getStudents = async () => {
    const response = await api.get("/");
    return response.data;
};

// Add student
export const addStudent = async (student) => {
    const response = await api.post("/", student);
    return response.data;
};

// Update student
export const updateStudent = async (id, student) => {
    const response = await api.put(`/${id}`, student);
    return response.data;
};

// Delete student
export const deleteStudent = async (id) => {
    const response = await api.delete(`/${id}`);
    return response.data;
};
