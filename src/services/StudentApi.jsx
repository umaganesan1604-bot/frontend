import axios from "axios";

const API_URL=`${import.meta.env.VITE_API_URL}/api/students`;//"http://localhost:5000/api/students";

//get all students

export const getStudents = async () => {
    const response = await axios.get(API_URL, {
        withCredentials: true
    });
    return response.data;
};

export const addStudents = async (student) => {
    const response = await axios.post(API_URL, student, {
        withCredentials: true
    });
    return response.data;
};

//update students

export const updateStudents=async (id,student)=>{
    const response=await axios.put(`${API_URL}/${id}`,student);
    return response.data;
};

//delete studnets
export const deleteStudents =async (id)=>{
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
};

//register studtnt
export const registerStudent= async (student)=>{
    const response=await axios.post(`${API_URL}/register`,student,{withCredentials:true});
    return response.data;
};

//login student
export const loginStudent=async (student)=>{
    const response=await axios.post(`${API_URL}/login`,student,{withCredentials:true});
    return response.data;
};

//get student 
export const getProfile=async ()=>{
    const response=await axios.get(`${API_URL}/profile`,{withCredentials:true});
    return response.data;
};

//