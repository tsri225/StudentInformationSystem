import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

const EditStudent = () => {
  const { id } = useParams();
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [studentClass, setStudentClass] = useState('');
  const [performance, setPerformance] = useState('');
  const [daysPresnt, setDaysPresent] = useState('');
  const [daysAbsent, setDaysAbsent] = useState('');
  const [totalDays, setTotalDays] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const res = await axios.get(`http://127.0.0.1:8080/students/${id}`);
        setName(res.data.name);
        setAge(res.data.age);
        setStudentClass(res.data.student_class);
        setPerformance(res.data.performance);
        setDaysPresent(res.data.days_present);
        setDaysAbsent(res.data.days_absent);
        setTotalDays(res.data.total_days);
      } catch (error) {
        console.error("Error fetching student:", error);
      }
    };
    fetchStudent();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const updatedStudent = { name, age, student_class: studentClass, performance,days_present:daysPresnt,days_absent:daysAbsent,total_days:totalDays };
    try {
      await axios.put(`http://127.0.0.1:8080/students/${id}`, updatedStudent);
      navigate('/students'); // Redirect to student list after updating
    } catch (error) {
      console.error("Error updating student:", error);
    }
  };

  return (
    <div className="container">
      <h2>Edit Student</h2>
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
        <button type="submit" className="btn btn-primary">Update Student</button>
      </form>
    </div>
  );
};

export default EditStudent;
