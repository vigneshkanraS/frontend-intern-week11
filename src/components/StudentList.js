import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function StudentList({ students, deleteStudent }) {
  const navigate = useNavigate();

  return (
    <div>
      <h2>📚 Student List</h2>
      <Link to="/students/add"><button>Add Student</button></Link>
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>#</th><th>Name</th><th>Email</th><th>Course</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.length === 0 ? (
            <tr><td colSpan="5">No students available</td></tr>
          ) : (
            students.map((s, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{s.name}</td>
                <td>{s.email}</td>
                <td>{s.course}</td>
                <td>
                  <button onClick={() => navigate(`/students/edit/${index}`)}>Edit</button>
                  <button onClick={() => deleteStudent(index)}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default StudentList;
