import React from 'react'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from "./Components/Navbar";
import Dashboard from './Pages/Dashboard';
import StudentList from './Pages/StudentList';
import AddStudent from './Pages/AddStudent';
import EditStudent from './Pages/EditStudent';

function App () {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />}/>
        <Route path='/students' element={<StudentList/>}/>
        <Route path='/add-student' element={<AddStudent/>}/>
        <Route path='/edit-student/:id' element={<EditStudent/>}/>
      </Routes>
    </Router>
  )
}

export default App
