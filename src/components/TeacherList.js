import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function TeacherList({ teachers, deleteTeacher }) {
  const navigate = useNavigate();

  return (
    <div>
      <h2>👩‍🏫 Teacher List</h2>
      <Link to="/teachers/add"><button>Add Teacher</button></Link>
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>#</th><th>Name</th><th>Email</th><th>Subject</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {teachers.length === 0 ? (
            <tr><td colSpan="5">No teachers available</td></tr>
          ) : (
            teachers.map((t, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{t.name}</td>
                <td>{t.email}</td>
                <td>{t.subject}</td>
                <td>
                  <button onClick={() => navigate(`/teachers/edit/${index}`)}>Edit</button>
                  <button onClick={() => deleteTeacher(index)}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default TeacherList;
