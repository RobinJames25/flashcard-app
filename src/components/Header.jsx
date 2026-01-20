import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import logoLarge from '../assets/logo-large.svg';

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Logic to determine active state
  // Study Mode is active only on the home page ('/')
  const isStudyMode = location.pathname === '/';
  
  // All Cards is active on the list page OR the create page
  const isAllCards = location.pathname === '/all-cards' || location.pathname === '/create';

  return (
    <header className="app-header">
      <div className="logo-container">
        <img src={logoLarge} alt="Flashcard App Logo" className="logo-icon" />
      </div>

      <nav className="mode-switch">
        <button 
          className={`nav-btn ${isStudyMode ? 'active' : ''}`} 
          onClick={() => navigate('/')}
        >
          Study Mode
        </button>
        <button 
          className={`nav-btn ${isAllCards ? 'active' : ''}`}
          onClick={() => navigate('/all-cards')}
        >
          All Cards
        </button>
      </nav>
    </header>
  );
};

export default Header;