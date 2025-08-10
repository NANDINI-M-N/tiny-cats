import React from 'react';
import './Header.css';

const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="header-container">
        <h1 className="header-title">🐱 Tiny Cats</h1>
        <p className="header-subtitle">AI explanations with adorable feline metaphors</p>
      </div>
    </header>
  );
};

export default Header; 