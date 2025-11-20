import React from 'react';
import { Layout } from './components/Layout';
import { TaskBoard } from './components/TaskBoard';
import { HealthStatus } from './components/HealthStatus';

export const App = () => {
  return (
    <Layout>
      <HealthStatus />
      <TaskBoard />
    </Layout>
  );
};
