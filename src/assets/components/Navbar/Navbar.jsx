import React, { useContext } from 'react';
import './Navbar.css';
import { UserContext } from '../../../context/UserContext';

const Navbar = () => {
  const { loggedin, login, logout } = useContext(UserContext);

  return (
    <nav className="navbar">
      <h2 className="navbar-logo">My App</h2>
      <div className="navbar-actions">
        {loggedin ? (
          <>
            <span className="welcome-text">Welcome 👋</span>
            <button className="btn logout-btn" onClick={logout}>
              Logout
            </button>
          </>
        ) : (
          <button className="btn login-btn" onClick={login}>
            Login
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
