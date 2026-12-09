import StudentCard from "../components/StudentCard";
// import { Button } from "@/components/ui/button";
import StudentDetails from "@/components/StudentDetails";
import StudentForm from "@/components/StudentForm";
import { useState,useEffect } from "react";
import socket from "../services/socket";
function Dashboard(){
//     const [Students,setStudents]=useState([]);
//     useEffect(()=>{
//     document.title="Student count"+Students.length
//     },[Students])
//    const addStudents=(student)=>{
//     setStudents([...Students,student])

//    }

useEffect(()=>{
 //connect to backend

 socket.on("connect",()=>{
    console.log("Connected to server",socket.id);
 });

 //check connection error
 socket.on("connect-error",(error)=>{
    console.log("connection error",error.message);
 });



    // return (
        // <div className="flex-1 bg-gray-100 p-6">
        //     <h2 className="mb-5 text-2xl font-bold">
        //         Dashboard
        //     </h2>
        //     <div className="grid grid-cols-3 shadow">
        //         <StudentCard
        //         Name="umaa"
        //         RollNo="58"
        //         />
        //         <StudentCard
        //         Name="elavarasi"
        //         RollNo="11"
        //         />
        //         <StudentCard
        //         Name="Harini"
        //         RollNo="18"
        //         />
        //     </div>
        //   <Button>Add Student</Button>
           
        // </div>
    //     <>
    //     <h1>Dashboard</h1>
    //     <p>Students Count:{Students.length}</p>
    //     <StudentForm addOn={addStudents}/>
    //     {Students.map((s,index)=>(
    //       <StudentDetails key={index} {...s}/>
    //     ))
    // }
        // </>
    // )
    return()=>{
        socket.off("connect");
        socket.off("connect_error");
    };
},[]);
return (
    <div>
    <h1>Student Dashboard</h1>
    <p>Welcome to Student Management System </p>
    <p>Check the browser console for socket.IO connect </p>
    </div>
);
}
export default Dashboard 