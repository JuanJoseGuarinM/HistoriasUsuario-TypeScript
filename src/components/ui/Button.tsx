import React from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
  text: string; // CA_04
  variant?: ButtonVariant; // CA_01
  size?: ButtonSize; // CA_02
  disabled?: boolean; // CA_03
  loading?: boolean; // CA_03
  leftIcon?: React.ReactNode; // CA_03
  rightIcon?: React.ReactNode; // CA_03
  onClick?: React.MouseEventHandler<HTMLButtonElement>; // CA_03
}

/**
 * Button reusable component with strong typing.
 * Supports variants, sizes, icons, disabled and loading states.
 */
export const Button: React.FC<ButtonProps> = ({
  text,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  leftIcon,
  rightIcon,
  onClick,
}) => {
  const base: React.CSSProperties = {
    border: 'none',
    borderRadius: 6,
    cursor: disabled || loading ? 'not-allowed' : 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    fontWeight: 600,
  };

  const variantMap: Record<ButtonVariant, React.CSSProperties> = {
    primary: { background: '#2563eb', color: '#fff' },
    secondary: { background: '#e5e7eb', color: '#111827' },
    danger: { background: '#dc2626', color: '#fff' },
  };

  const sizeMap: Record<ButtonSize, React.CSSProperties> = {
    sm: { padding: '6px 10px', fontSize: 12 },
    md: { padding: '8px 14px', fontSize: 14 },
    lg: { padding: '12px 18px', fontSize: 16 },
  };

  const style: React.CSSProperties = {
    ...base,
    ...(variantMap[variant] || variantMap.primary),
    ...(sizeMap[size] || sizeMap.md),
    opacity: disabled ? 0.6 : 1,
  };

  return (
    <button style={style} disabled={disabled || loading} onClick={onClick}>
      {loading ? (
        <span style={{ display: 'inline-block' }}>Cargando...</span>
      ) : (
        <>
          {leftIcon}
          <span>{text}</span>
          {rightIcon}
        </>
      )}
    </button>
  );
};

export default Button;
