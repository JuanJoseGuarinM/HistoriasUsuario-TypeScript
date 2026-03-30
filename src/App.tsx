import React from 'react';
import { products } from './data/data';
import ProductCard from './components/ProductCard';

function App() {
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <header style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1>Mi E-commerce Lite</h1>
        <p>Listado de Productos (TypeScript + React)</p>
      </header>

      <main style={{ 
        display: 'flex', 
        flexWrap: 'wrap', 
        justifyContent: 'center' 
      }}>
        {/* Renderizado con .map() (CA_08) */}
        {products.map((item) => (
          <ProductCard key={item.sku} product={item} />
        ))}
      </main>
    </div>
  );
}

export default App;