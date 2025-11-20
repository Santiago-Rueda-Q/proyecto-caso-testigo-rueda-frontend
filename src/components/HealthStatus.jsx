import React, { useEffect, useState } from 'react';
import { apiClient } from '../api/client';

export const HealthStatus = () => {
  const [status, setStatus] = useState('checking');
  const [message, setMessage] = useState('Verificando backend...');

  useEffect(() => {
    const check = async () => {
      try {
        const res = await apiClient.get('/health');
        if (res.data?.status === 'ok') {
          setStatus('ok');
          setMessage('Backend operativo');
        } else {
          setStatus('error');
          setMessage('Respuesta inesperada del backend');
        }
      } catch (err) {
        setStatus('error');
        setMessage('No se pudo conectar con el backend');
      }
    };
    check();
  }, []);

  return (
    <div className={`health health-${status}`}>
      <span className="dot" />
      <span>{message}</span>
    </div>
  );
};
