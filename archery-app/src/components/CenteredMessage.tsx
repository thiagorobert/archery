import React from 'react';

interface CenteredMessageProps {
  title: string;
  subtitle?: string;
  showSpinner?: boolean;
}

export const CenteredMessage: React.FC<CenteredMessageProps> = ({
  title,
  subtitle,
  showSpinner = false,
}) => {
  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#f8f9fa',
        gap: '16px',
      }}
    >
      {showSpinner && (
        <>
          <div
            style={{
              width: '48px',
              height: '48px',
              border: '4px solid #e5e7eb',
              borderTopColor: '#3b82f6',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite',
            }}
          />
          <style>{`
            @keyframes spin {
              to {
                transform: rotate(360deg);
              }
            }
          `}</style>
        </>
      )}
      <div style={{ textAlign: 'center' }}>
        <h1
          style={{
            fontSize: '20px',
            fontWeight: 700,
            color: '#1f2937',
            margin: 0,
          }}
        >
          {title}
        </h1>
        {subtitle && (
          <div style={{ fontSize: '14px', color: '#6b7280', marginTop: '8px' }}>
            {subtitle}
          </div>
        )}
      </div>
    </div>
  );
};
