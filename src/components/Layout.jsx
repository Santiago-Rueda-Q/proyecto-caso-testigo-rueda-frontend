import React from 'react';
import { Navbar } from './Navbar';

export const Layout = ({ children }) => {
  return (
    <div className="app-root">
      <Navbar />
      <main className="app-main">
        {children}
      </main>
    </div>
  );
};
