import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AddStudent = () => {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [studentClass, setStudentClass] = useState('');
  const [performance, setPerformance] = useState('');
  const [daysPresnt, setDaysPresent] = useState('');
  const [daysAbsent, setDaysAbsent] = useState('');
  const [totalDays, setTotalDays] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newStudent = { name, age, student_class: studentClass, performance,days_present:daysPresnt,days_absent:daysAbsent,total_days:totalDays };
    try {
      await axios.post('http://127.0.0.1:8080/students/', newStudent);
      navigate('/students'); // Redirect to student list after adding
    } catch (error) {
      console.error("Error adding student:", error);
    }
  };

  return (
    <div className="container">
      <h2>Add Student</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label hero-text">Name</label>
          <input
            type="text"
            className="form-control"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="mb-3">
          <label className="form-label hero-text">Age</label>
          <input
            type="number"
            className="form-control"
            placeholder="Age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
        </div>
        <div className="mb-3">
          <label className="form-label hero-text">Class</label>
          <input
            type="text"
            className="form-control"
            placeholder="Class"
            value={studentClass}
            onChange={(e) => setStudentClass(e.target.value)}
          />
        </div>
        <div className="mb-3">
          <label className="form-label hero-text">Performance</label>
          <input
            type="text"
            className="form-control"
            placeholder="Performance"
            value={performance}
            onChange={(e) => setPerformance(e.target.value)}
          />
        </div>
        <div className="mb-3">
          <label className="form-label hero-text">Present</label>
          <input
            type="number"
            className="form-control"
            placeholder="present"
            value={daysPresnt}
            onChange={(e) => setDaysPresent(e.target.value)}
          />
        </div>
        <div className="mb-3">
          <label className="form-label hero-text">Absent</label>
          <input
            type="number"
            className="form-control"
            placeholder="absent"
            value={daysAbsent}
            onChange={(e) => setDaysAbsent(e.target.value)}
          />
        </div>
        <div className="mb-3">
          <label className="form-label hero-text">Total days</label>
          <input
            type="number"
            className="form-control"
            placeholder="total days"
            value={totalDays}
            onChange={(e) => setTotalDays(e.target.value)}
          />
        </div>
        <button type="submit" className="btn btn-primary">Add Student</button>
      </form>
    </div>
  );
};

export default AddStudent;
