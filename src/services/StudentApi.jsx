import axios from "axios";

const API_URL="http://localhost:5000/api/student";

//get all students

export const getStudents=async ()=>{
    const response=await axios.get(API_URL);
    return response.data;
};

//add students
export const addStudents=async (student)=>{
 const response = await axios.post(API_URL,student);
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