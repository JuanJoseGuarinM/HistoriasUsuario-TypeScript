import React from 'react';
import Badge from './Badge';

interface CardProps {
  title: string; // CA_10
  type: 'green' | 'white' | 'black'; // CA_10
  badges: React.ReactNode; // CA_13 - require at least one Badge
  imageUrl?: string; // CA_11
  footer?: React.ReactNode; // CA_12
  children?: React.ReactNode;
}

/**
 * Card component with integrated badges and optional footer (for actions).
 */
export const Card: React.FC<CardProps> = ({ title, type, badges, imageUrl, footer, children }) => {
  const bgMap: Record<typeof type, React.CSSProperties> = {
    green: { background: '#ecfdf5', color: '#065f46' },
    white: { background: '#ffffff', color: '#111827' },
    black: { background: '#111827', color: '#ffffff' },
  } as const;

  const style: React.CSSProperties = {
    width: 240,
    borderRadius: 10,
    padding: 12,
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
    ...bgMap[type],
  };

  const headerStyle: React.CSSProperties = { display: 'flex', justifyContent: 'space-between', alignItems: 'center' };

  return (
    <article style={style}>
      <div style={headerStyle}>
        <h3 style={{ margin: 0, fontSize: 16 }}>{title}</h3>
        <div>{badges}</div>
      </div>

      {imageUrl && <img src={imageUrl} alt={title} style={{ width: '100%', borderRadius: 6 }} />}

      <div style={{ flex: 1 }}>{children}</div>

      {footer && <div style={{ marginTop: 6 }}>{footer}</div>}
    </article>
  );
};

export default Card;
