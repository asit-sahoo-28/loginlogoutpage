import React, { useState, createContext } from 'react';

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [loggedin, setLoggedIn] = useState(false);

  const login = () => setLoggedIn(true);
  const logout = () => setLoggedIn(false);

  return (
    <UserContext.Provider value={{ loggedin, login, logout }}>
      {children}
    </UserContext.Provider>
  );
};
