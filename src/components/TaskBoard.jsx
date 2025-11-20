import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTasks, setFilterStatus } from '../features/tasks/tasksSlice';
import { TaskForm } from './TaskForm';
import { TaskFilters } from './TaskFilters';
import { TaskList } from './TaskList';

export const TaskBoard = () => {
  const dispatch = useDispatch();
  const { status, error, filterStatus } = useSelector((state) => state.tasks);

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  return (
    <section className="task-board">
      <div className="task-board-header">
        <h2>Tareas empresariales</h2>
        <p>Gestione tareas pendientes, en progreso y finalizadas.</p>
      </div>

      <div className="task-board-grid">
        <div className="task-column task-column-form">
          <TaskForm />
        </div>
        <div className="task-column task-column-list">
          <TaskFilters
            value={filterStatus}
            onChange={(value) => dispatch(setFilterStatus(value))}
          />

          {status === 'loading' && <p>Cargando tareas...</p>}
          {status === 'failed' && <p className="error">Error: {error}</p>}

          <TaskList />
        </div>
      </div>
    </section>
  );
};
