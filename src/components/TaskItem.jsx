import React from 'react';
import { useDispatch } from 'react-redux';
import { completeTask, deleteTask } from '../features/tasks/tasksSlice';

export const TaskItem = ({ task }) => {
  const dispatch = useDispatch();

  const handleComplete = () => {
    if (task.status === 'done') return;
    dispatch(completeTask(task.id));
  };

  const handleDelete = () => {
    if (window.confirm('¿Eliminar esta tarea?')) {
      dispatch(deleteTask(task.id));
    }
  };

  return (
    <article className={`task-item status-${task.status}`}>
      <header className="task-item-header">
        <h4>{task.title}</h4>
        <span className="badge">P{task.priority}</span>
      </header>
      {task.description && <p className="task-item-desc">{task.description}</p>}
      <footer className="task-item-footer">
        <span className={`status-label status-${task.status}`}>
          {task.status === 'pending' && 'Pendiente'}
          {task.status === 'in_progress' && 'En progreso'}
          {task.status === 'done' && 'Completada'}
        </span>
        <div className="task-item-actions">
          <button type="button" onClick={handleComplete} disabled={task.status === 'done'}>
            Marcar como hecha
          </button>
          <button type="button" className="btn-danger" onClick={handleDelete}>
            Eliminar
          </button>
        </div>
      </footer>
    </article>
  );
};
