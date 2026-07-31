import React, { createContext, useContext, useState, useEffect } from "react";
import { authService } from "@/services/auth.service.js";
import { Loader } from "@/ui/Loader.jsx";

const AuthContext = createContext(undefined);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
    const initAuth = async () => {
      try {
        const profile = await authService.getProfile();
        if (profile) {
          setUser(profile);
          setIsAuthenticated(true);
        }
      } catch (error) {
        console.log("Not logged in"); 
      } finally {
        setIsLoading(false);
      }
    };
    initAuth();
  }, []);

  const login = (userData) => {
    setUser(userData);
    setIsAuthenticated(true);
  };

  const logout = async () => {
    await authService.logout();
    setUser(null);
    setIsAuthenticated(false);
  };

  if (isLoading) {
    return <Loader fullScreen />;
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
