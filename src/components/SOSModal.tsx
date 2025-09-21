// src/components/SOSModal.tsx
import React from 'react';

// Define the types for the component's props
interface SOSModalProps {
  onClose: () => void;
}

const SOSModal: React.FC<SOSModalProps> = ({ onClose }) => {
  const suicidePreventionHelpline = 'tel:9152987821';
  // --- This line has been updated ---
  const counselorPhone = 'tel:+919121611029';
  const counselorEmail = 'mailto:abhinaaavvv07187@gmail.com';

  // Define the style objects with specific CSS properties
  const modalOverlayStyle: React.CSSProperties = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    background: 'linear-gradient(135deg, rgba(224, 247, 250, 0.95) 0%, rgba(178, 235, 242, 0.95) 100%)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 9999,
  };

  const modalContentStyle: React.CSSProperties = {
    fontFamily: 'sans-serif',
    textAlign: 'center',
    color: '#004d40',
    padding: '40px',
  };

  const buttonStyle: React.CSSProperties = {
    display: 'block',
    width: '300px',
    padding: '20px',
    margin: '15px auto',
    borderRadius: '10px',
    border: 'none',
    fontSize: '1.2rem',
    fontWeight: 'bold',
    cursor: 'pointer',
    textDecoration: 'none',
    color: 'white',
    boxShadow: '0 4px 8px rgba(0,0,0,0.15)',
  };

  return (
    <div style={modalOverlayStyle}>
      <div style={modalContentStyle}>
        <h1 style={{ fontSize: '2.5rem' }}>It's Okay to Ask for Help</h1>
        <p style={{ fontSize: '1.2rem', marginBottom: '40px' }}>Help is available. Please reach out to someone who can support you.</p>

        <a href={suicidePreventionHelpline} style={{ ...buttonStyle, backgroundColor: '#c62828' }}>
          📞 Call Suicide Prevention Helpline
        </a>
        <a href={counselorPhone} style={{ ...buttonStyle, backgroundColor: '#00796b' }}>
          📱 Call Your Counselor
        </a>
        <a href={counselorEmail} style={{ ...buttonStyle, backgroundColor: '#00796b' }}>
          ✉️ Email Your Counselor
        </a>

        <button onClick={onClose} style={{ ...buttonStyle, backgroundColor: 'transparent', color: '#004d40', marginTop: '40px', boxShadow: 'none' }}>
          Close
        </button>
      </div>
    </div>
  );
};

export default SOSModal;