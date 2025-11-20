import React from 'react';

const options = [
  { value: 'all', label: 'Todas' },
  { value: 'pending', label: 'Pendientes' },
  { value: 'in_progress', label: 'En progreso' },
  { value: 'done', label: 'Completadas' },
];

export const TaskFilters = ({ value, onChange }) => {
  return (
    <div className="filters">
      <span>Filtrar por estado:</span>
      <div className="filters-group">
        {options.map((opt) => (
          <button
            key={opt.value}
            type="button"
            className={value === opt.value ? 'pill pill-active' : 'pill'}
            onClick={() => onChange(opt.value)}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
};
