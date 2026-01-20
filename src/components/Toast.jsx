import React, { useEffect } from 'react';
import iconCross from '../assets/icon-cross.svg'; // Ensure you have this icon

const Toast = ({ message, onClose }) => {
  
  // Auto-dismiss logic: closes after 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);

    // Cleanup timer if component unmounts
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="toast-container">
      <div className="toast-notification">
        <span className="toast-text">{message}</span>
        <button 
            className="toast-close" 
            onClick={onClose} 
            aria-label="Close notification"
        >
          <img src={iconCross} alt="Close" />
        </button>
      </div>
    </div>
  );
};

export default Toast;