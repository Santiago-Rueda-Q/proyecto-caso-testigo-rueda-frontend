import React from 'react';
import { useSelector } from 'react-redux';
import { TaskItem } from './TaskItem';

export const TaskList = () => {
  const { items, filterStatus } = useSelector((state) => state.tasks);

  const filtered = items.filter((t) => {
    if (filterStatus === 'all') return true;
    return t.status === filterStatus;
  });

  if (filtered.length === 0) {
    return <p className="empty-state">No hay tareas para mostrar.</p>;
  }

  return (
    <div className="task-list">
      {filtered.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </div>
  );
};
