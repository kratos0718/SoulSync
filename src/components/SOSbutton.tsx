// src/components/SOSButton.tsx
import React from 'react';

// Define the types for the component's props
interface SOSButtonProps {
  onClick: () => void;
}

const SOSButton: React.FC<SOSButtonProps> = ({ onClick }) => {
  // Define the style object with CSS properties
  const buttonStyle: React.CSSProperties = {
    position: 'fixed',
    bottom: '20px',
    right: '20px',
    width: '60px',
    height: '60px',
    borderRadius: '50%',
    backgroundColor: '#d32f2f', // Red color
    color: 'white',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: '1.2rem',
    fontWeight: 'bold',
    border: 'none',
    cursor: 'pointer',
    boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
    zIndex: 1000,
  };

  return (
    <button style={buttonStyle} onClick={onClick}>
      SOS
    </button>
  );
};

export default SOSButton;