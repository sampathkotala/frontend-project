import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('restaurantUser');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        console.error('Error loading user from localStorage:', error);
      }
    }
    setIsLoading(false);
  }, []);

  // Save user to localStorage whenever it changes
  useEffect(() => {
    if (user) {
      localStorage.setItem('restaurantUser', JSON.stringify(user));
    } else {
      localStorage.removeItem('restaurantUser');
    }
  }, [user]);

  const login = (email, password) => {
    // In a real app, this would make an API call
    // For frontend-only, we'll check against localStorage
    const users = JSON.parse(localStorage.getItem('restaurantUsers') || '[]');
    const foundUser = users.find(
      (u) => u.email === email && u.password === password
    );

    if (foundUser) {
      const { password: _, ...userWithoutPassword } = foundUser;
      setUser(userWithoutPassword);
      return { success: true, message: 'Login successful!' };
    }

    return { success: false, message: 'Invalid email or password' };
  };

  const signup = (name, email, password, phone) => {
    // In a real app, this would make an API call
    // For frontend-only, we'll save to localStorage
    const users = JSON.parse(localStorage.getItem('restaurantUsers') || '[]');

    // Check if user already exists
    if (users.find((u) => u.email === email)) {
      return { success: false, message: 'Email already registered' };
    }

    const newUser = {
      id: Date.now(),
      name,
      email,
      password, // In production, this should be hashed
      phone,
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    localStorage.setItem('restaurantUsers', JSON.stringify(users));

    // Auto-login after signup
    const { password: _, ...userWithoutPassword } = newUser;
    setUser(userWithoutPassword);

    return { success: true, message: 'Account created successfully!' };
  };

  const logout = () => {
    setUser(null);
  };

  const value = {
    user,
    login,
    signup,
    logout,
    isLoading,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
