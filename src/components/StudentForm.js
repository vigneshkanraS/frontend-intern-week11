import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

function StudentForm({ students, setStudents }) {
  const [formData, setFormData] = useState({ name: '', email: '', course: '' });
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = id !== undefined;

  useEffect(() => {
    if (isEdit) {
      const studentToEdit = students[id];
      if (studentToEdit) setFormData(studentToEdit);
    }
  }, [id, isEdit, students]);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.course) {
      alert("All fields are required.");
      return;
    }

    const updatedList = [...students];
    if (isEdit) {
      updatedList[id] = formData;
    } else {
      updatedList.push(formData);
    }
    setStudents(updatedList);
    navigate('/students');
  };

  return (
    <div>
      <h2>{isEdit ? '✏️ Edit Student' : '➕ Add Student'}</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} />
        <input name="email" placeholder="Email" value={formData.email} onChange={handleChange} />
        <input name="course" placeholder="Course" value={formData.course} onChange={handleChange} />
        <button type="submit">{isEdit ? 'Update' : 'Add'}</button>
      </form>
    </div>
  );
}

export default StudentForm;
