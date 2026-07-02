import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import StudentFilter from './StudentFilter';

const StudentList = () => {
  const [students, setStudents] = useState([]);

  const [filteredStudents, setFilteredStudents] = useState(students);

  const handleFilter = (filtered) => {
    setFilteredStudents(filtered);
  };

  useEffect(() => {
    const fetchStudents = async () => {
      try{
        const res = await axios.get('http://127.0.0.1:8080/students/');
        console.log(res);
        setStudents(res.data);
      }catch (error){
        console.error('There is error',error);
      }      
      
    };
    fetchStudents();
  }, []);

  const handleDelete = async (id) => {
    await axios.delete(`http://127.0.0.1:8080/students/${id}`);
    setStudents(students.filter(student => student.id !== id));
  };
  const calculateAttendancePercentage = (days_present, total_days) => {
    return ((days_present / total_days) * 100).toFixed(2); // Returning percentage with two decimal places
  };
  return (
    <div className="container">
      <h2>Student List</h2>
      <StudentFilter students={students} onFilter={handleFilter} />
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Class</th>
            <th>Performane</th>
            <th>Days Present</th>
            <th>Days Absent</th>
            <th>Total Days</th>
            <th>Attendance Percentage</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
        {filteredStudents.length > 0 ? (
            filteredStudents.map(student => (
              <tr key={student.id}>
                <td>{student.name}</td>
                <td>{student.age}</td>
                <td>{student.student_class}</td>
                <td>{student.performance}</td>
                <td>{student.days_present}</td>
                <td>{student.days_absent}</td>
                <td>{student.total_days}</td>
                <td>{calculateAttendancePercentage(student.days_present,student.total_days)}%</td>
                <td>
                <Link className="btn" to={`/edit-student/${student.id}`}>Edit</Link> |{' '}
                <button className="btn" onClick={() => handleDelete(student.id)}>Delete</button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5">No students found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default StudentList;