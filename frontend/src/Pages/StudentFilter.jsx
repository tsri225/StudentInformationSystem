import React, { useState,useEffect } from 'react';

const StudentFilter = ({ students, onFilter }) => {
    const [selectedAge, setSelectedAge] = useState('');
    const [selectedClass, setSelectedClass] = useState(''); 
    const [selectedPerformance, setSelectedPerformance] = useState('');
    const [search, setSearch] = useState('');

  // Function to handle filtering
  useEffect(() => {
    let filteredStudents = students;

    // Search filter
    if (search) {
      filteredStudents = filteredStudents.filter(student =>
        student.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Class filter
    if (selectedClass) {
      filteredStudents = filteredStudents.filter(student => student.student_class === selectedClass);
    }

    // Age filter
    if (selectedAge) {
      filteredStudents = filteredStudents.filter(student => student.age === parseInt(selectedAge));
    }

    // Performance filter
    if (selectedPerformance) {
      filteredStudents = filteredStudents.filter(student => student.performance === selectedPerformance);
    }

    // Pass the filtered data to the parent component
    onFilter(filteredStudents);
  }, [search, selectedClass, selectedAge, selectedPerformance, students, onFilter]);


  return (
    <div className="student-filter">
      <div className="filter-group">
        <label className='hero-text'>Search Students</label>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search Students"
        />
      </div>
    
    <div className='group'>
      <div className="filter-group filter">
        <label className='hero-text'>Age</label>
        <select value={selectedAge} onChange={(e) => setSelectedAge(e.target.value)} className='select'>
          <option value="">All</option>
          <option value="22">22</option>
          <option value="21">21</option>
          <option value="20">20</option>
          <option value="19">19</option>
          <option value="18">18</option>
          <option value="17">17</option>
          {/* Add more ages as needed */}
        </select>
      </div>

      <div className="filter-group filter">
        <label className='hero-text'>Class</label>
        <select value={selectedClass} onChange={(e) => setSelectedClass(e.target.value)} className='select'>
          <option value="">All</option>
          <option value="CSE">CSE</option>
          <option value="ECE">ECE</option>
          <option value="IT">IT</option>
          <option value="EEE">EEE</option>
          <option value="CIV">CIV</option>
          <option value="MECH">MECH</option>
          <option value="BIO">BIO</option>
          <option value="AI">AI</option>
          <option value="AID">AID</option>
          <option value="AIM">AIM</option>
          <option value="CSM">CSM</option>
          {/* Add more classes as needed */}
        </select>
      </div>

      <div className="filter-group filter">
        <label className='hero-text'>Performance</label>
        <select value={selectedPerformance} onChange={(e) => setSelectedPerformance(e.target.value)} className='select'>
          <option value="">All</option>
          <option value="S">S</option>
          <option value="A">A</option>
          <option value="B">B</option>
          <option value="C">C</option>
          <option value="D">D</option>
          <option value="E">E</option>
          <option value="F">F</option>
          {/* Add more performance grades as needed */}
        </select>
        </div>
    </div>
    </div>
  );
};

export default StudentFilter;
