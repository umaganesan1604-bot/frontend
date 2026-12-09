
import axios from "axios";

const API_URL = `${import.meta.env.VITE_API_URL}/api/students`;

// Get all students
export const getStudents = async () => {
    const response = await axios.get(API_URL, {
        withCredentials: true
    });
    return response.data;
};

// Add student
export const addStudents = async (student) => {
    const response = await axios.post(API_URL, student, {
        withCredentials: true
    });
    return response.data;
};

// Update student
export const updateStudents = async (id, student) => {
    const response = await axios.put(
        `${API_URL}/${id}`,
        student,
        {
            withCredentials: true
        }
    );
    return response.data;
};

// Delete student
export const deleteStudents = async (id) => {
    const response = await axios.delete(
        `${API_URL}/${id}`,
        {
            withCredentials: true
        }
    );
    return response.data;
};

// Register student
export const registerStudent = async (student) => {
    const response = await axios.post(
        `${API_URL}/register`,
        student,
        {
            withCredentials: true
        }
    );
    return response.data;
};

// Login student
export const loginStudent = async (student) => {
    const response = await axios.post(
        `${API_URL}/login`,
        student,
        {
            withCredentials: true
        }
    );
    return response.data;
};

// Get profile
export const getProfile = async () => {
    const response = await axios.get(
        `${API_URL}/profile`,
        {
            withCredentials: true
        }
    );
    return response.data;
};
