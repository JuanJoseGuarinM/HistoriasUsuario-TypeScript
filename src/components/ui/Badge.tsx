import React from 'react';

export type BadgeStatus = 'success' | 'warning' | 'info' | 'error' | 'neutral';

interface BadgeProps {
  label: string; // CA_06
  status?: BadgeStatus; // CA_07
  icon?: React.ReactNode; // CA_08
}

/**
 * Badge component to show small status/category labels.
 */
export const Badge: React.FC<BadgeProps> = ({ label, status = 'neutral', icon }) => {
  const colorMap: Record<BadgeStatus, { background: string; color: string }> = {
    success: { background: '#dcfce7', color: '#166534' },
    warning: { background: '#fef3c7', color: '#92400e' },
    info: { background: '#dbecff', color: '#0b5fff' },
    error: { background: '#fee2e2', color: '#991b1b' },
    neutral: { background: '#f3f4f6', color: '#374151' },
  };

  const style: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    padding: '4px 8px',
    borderRadius: 999,
    fontSize: 12,
    fontWeight: 600,
    ...colorMap[status],
  };

  return (
    <span style={style}>
      {icon}
      <span>{label}</span>
    </span>
  );
};

export default Badge;
