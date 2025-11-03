
import React from 'react';

const Header = ({ onBack, showBackButton = false }) => {
  return (
    <header>
      <div className="container">
        <div className="header-content">
          {showBackButton && (
            <button className="back-btn" onClick={onBack}>
              <i className="fas fa-arrow-left"></i>
            </button>
          )}
          <div className="logo">
            <i className="fas fa-utensils"></i>
            <span>Fastor</span>
          </div>
          <div className="user-info">
            <div className="user-avatar">U</div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;