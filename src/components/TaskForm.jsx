import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { createTask } from '../features/tasks/tasksSlice';

const initialForm = {
  title: '',
  description: '',
  priority: 3,
};

export const TaskForm = () => {
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const dispatch = useDispatch();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    try {
      setSubmitting(true);
      await dispatch(createTask({
        title: form.title.trim(),
        description: form.description.trim() || null,
        priority: Number(form.priority),
      })).unwrap();
      setForm(initialForm);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h3>Nueva tarea</h3>
      <div className="field">
        <label>Título</label>
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Ej: Revisar contrato del cliente"
          required
        />
      </div>
      <div className="field">
        <label>Descripción</label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Detalles adicionales, responsables, etc."
          rows={3}
        />
      </div>
      <div className="field">
        <label>Prioridad</label>
        <select name="priority" value={form.priority} onChange={handleChange}>
          <option value={1}>Alta</option>
          <option value={2}>Media</option>
          <option value={3}>Normal</option>
          <option value={4}>Baja</option>
          <option value={5}>Muy baja</option>
        </select>
      </div>
      <button type="submit" disabled={submitting}>
        {submitting ? 'Guardando...' : 'Crear tarea'}
      </button>
    </form>
  );
};
