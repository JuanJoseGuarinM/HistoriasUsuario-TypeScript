import React from 'react';
import { Product } from '../interfaces/types';
import Card from './ui/Card';
import Badge from './ui/Badge';
import Button from './ui/Button';

interface ProductCardProps {
  product: Product;
}

/**
 * ProductCard ahora reutiliza `Card`, `Badge` y `Button`.
 * Cumple CA_10..CA_13: incluye title, type, badges y footer con Button.
 */
const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div style={{ margin: 10 }}>
      <Card
        title={product.name}
        type={product.category === 'Green' ? 'green' : 'white'}
        badges={<Badge label={product.category} status="neutral" />}
        imageUrl={product.imageUrl}
        footer={
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <Button text="Comprar" variant="primary" onClick={() => alert(`Comprar ${product.name}`)} />
          </div>
        }
      >
        <p style={{ margin: 0 }}><strong>Precio:</strong> ${product.price}</p>
      </Card>
    </div>
  );
};

export default ProductCard;