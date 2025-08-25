import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

function TeacherForm({ teachers, setTeachers }) {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '' });
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = id !== undefined;

  useEffect(() => {
    if (isEdit) {
      const teacherToEdit = teachers[id];
      if (teacherToEdit) setFormData(teacherToEdit);
    }
  }, [id, isEdit, teachers]);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.subject) {
      alert("All fields are required.");
      return;
    }

    const updatedList = [...teachers];
    if (isEdit) {
      updatedList[id] = formData;
    } else {
      updatedList.push(formData);
    }
    setTeachers(updatedList);
    navigate('/teachers');
  };

  return (
    <div>
      <h2>{isEdit ? '✏️ Edit Teacher' : '➕ Add Teacher'}</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} />
        <input name="email" placeholder="Email" value={formData.email} onChange={handleChange} />
        <input name="subject" placeholder="Subject" value={formData.subject} onChange={handleChange} />
        <button type="submit">{isEdit ? 'Update' : 'Add'}</button>
      </form>
    </div>
  );
}

export default TeacherForm;
