import React from 'react';

export const Navbar = () => {
  return (
    <header className="navbar">
      <div className="navbar-brand">
        <span className="logo-dot" />
        <span>Task Manager – Caso Testigo Rueda</span>
      </div>
      <div className="navbar-meta">
        <span>Frontend SPA · React + Redux</span>
      </div>
    </header>
  );
};
