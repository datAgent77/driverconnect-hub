import React, { createContext, useContext, useState, ReactNode } from "react";

export type UserRole = "driver" | "employer";

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => void;
  signup: (email: string, password: string, name: string, role: UserRole) => void;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const login = (email: string, _password: string) => {
    setIsLoading(true);
    setTimeout(() => {
      const isEmployer = email.includes("employer") || email.includes("company");
      setUser({
        id: isEmployer ? "e1" : "d1",
        email,
        name: isEmployer ? "Swift Logistics" : "Marcus Johnson",
        role: isEmployer ? "employer" : "driver",
      });
      setIsLoading(false);
    }, 800);
  };

  const signup = (email: string, _password: string, name: string, role: UserRole) => {
    setIsLoading(true);
    setTimeout(() => {
      setUser({ id: role === "employer" ? "e1" : "d1", email, name, role });
      setIsLoading(false);
    }, 800);
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
