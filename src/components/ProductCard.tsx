import React from 'react';
import { Product } from '../interfaces/types';

// Tipamos estrictamente las props (CA_10)
interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div style={{ 
      border: '1px solid #ddd', 
      borderRadius: '8px', 
      padding: '16px', 
      margin: '10px', 
      width: '200px',
      textAlign: 'center',
      boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
    }}>
      <img src={product.imageUrl} alt={product.name} style={{ width: '100%', borderRadius: '4px' }} />
      <h3 style={{ fontSize: '1.1rem' }}>{product.name}</h3>
      <p><strong>Precio:</strong> ${product.price}</p>
      <span style={{ 
        background: '#eee', 
        padding: '2px 8px', 
        borderRadius: '12px', 
        fontSize: '0.8rem' 
      }}>
        {product.category}
      </span>
    </div>
  );
};

export default ProductCard;