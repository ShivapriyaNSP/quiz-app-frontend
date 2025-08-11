import React, { createContext, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState([
    {
      email: "admin@info.com",
      password: "admin123",
      name: "Admin User",
      role: "admin",
    },
    {
      email: "employee@info.com",
      password: "employee123",
      name: "John Doe",
      role: "employee",
    },
  ]);

  const login = (email, password) => {
    const user = users.find(
      (u) => u.email === email && u.password === password
    );
    if (user) {
      setCurrentUser(user);
      return true;
    }
    return false;
  };

  const register = (email, password, name) => {
    if (users.some((u) => u.email === email)) {
      return false; // Email already exists
    }
    const newUser = { email, password, name, role: "employee" };
    setUsers([...users, newUser]);
    setCurrentUser(newUser);
    return true;
  };

  const logout = () => {
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider value={{ currentUser, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
