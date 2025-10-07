import React from 'react';

const Header = () => {
  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <h1 className="header-title">
            <span className="header-icon">📝</span>
            Todo App
          </h1>
          <p className="header-subtitle">
            Stay organized and get things done
          </p>
        </div>
      </div>
    </header>
  );
};

export default Header;
