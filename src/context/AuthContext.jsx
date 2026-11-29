import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [token, setToken] = useState(() => {
    return localStorage.getItem("token");
  });

  // LOGIN
  const login = async (email, password) => {

    const response = await fetch(
      `http://localhost:3001/users?email=${encodeURIComponent(email)}`
    );

    if (!response.ok) {
      throw new Error("Server error");
    }

    const users = await response.json();

    const validUser = users.find(
      (item) => item.password === password
    );

    if (!validUser) {
      throw new Error("Invalid email or password");
    }

    // Create mock token
    const newToken = crypto.randomUUID();

    // Store user without password
    const loggedUser = {
      id: validUser.id,
      email: validUser.email,
    };

    // Save in React state
    setUser(loggedUser);
    setToken(newToken);

    // Save in localStorage
    localStorage.setItem("user", JSON.stringify(loggedUser));
    localStorage.setItem("token", newToken);

    return loggedUser;
  };

  // LOGOUT
  const logout = () => {

    setUser(null);
    setToken(null);

    localStorage.removeItem("user");
    localStorage.removeItem("token");
  };

  // AUTHENTICATION CHECK
  const isAuthenticated = Boolean(user && token);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);