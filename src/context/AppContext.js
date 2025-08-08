import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const AppContext = createContext();

// Create a provider component
export const AppProvider = ({ children }) => {
  const [state, setState] = useState({
    user: null,
    isLoggedIn: false,
    healthSeverityAssessment:{}
  });

  useEffect(() => {
    const loadUserData = async () => {
      try {
        const userData = await AsyncStorage.getItem('user');
        if (userData) {
          setState({ user: JSON.parse(userData), isLoggedIn: true });
        }
      } catch (error) {
        console.error("Failed to load user data", error);
      }
    };

    loadUserData();
  }, []);

  const login = async (userData) => {
    try {
      await AsyncStorage.setItem('isLoggedIn', userData);
      setState({ isLoggedIn: userData });
    } catch (error) {
      console.error("Failed to save user data", error);
    }
  };

  // Logout function with AsyncStorage
  const logout = async () => {
    try {
      await AsyncStorage.removeItem('user');
      setState({ user: null, isLoggedIn: false });
    } catch (error) {
      console.error("Failed to remove user data", error);
    }
  };

  const setHealthSeverityAssessment = (assessment) => {
    setState((prevState) => ({
      ...prevState,
      healthSeverityAssessment: assessment,
    }));
  };

  return (
    <AppContext.Provider value={{ state, login, logout, setHealthSeverityAssessment }}>
      {children}
    </AppContext.Provider>
  );
};
