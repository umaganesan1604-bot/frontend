import React from 'react'
import {Link} from  'react-router-dom'

const Navbar = () => {
  return (
    <nav className="bg-blue-500 text-2xl p-4 text-white flex flex-row gap-2">
        <h1 className="text-xl font-bold">Student Management System</h1>
        <Link to="/home" className="text-xl font-bold text-red-500">Home</Link>
        <Link to="/questions" className="text-xl font-bold text-green-500">Q&A</Link>
        <Link to="/chatbot" className="text-xl font-bold text-yellow-500">AI chatbot</Link>
    </nav>
  )
}

export default Navbar