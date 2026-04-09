import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ProductsList } from './ProductsList';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Bienvenido al Dashboard</h2>
        <button onClick={() => navigate('/')}>Cerrar Sesión</button>
      </div>
      <ProductsList />
    </div>
  );
};
