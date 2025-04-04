// src/providers/auth/AuthContext.tsx

"use client"; // This directive ensures that the component is rendered on the client side.

import { createContext, useState, useEffect, useContext } from "react";
import { loginUser, getProfile } from "@/services/authService";
import { setToken, removeToken, getToken } from "@/lib/utils";
import { useRouter } from "next/navigation";

interface AuthContextProps {
  user: any;
  login: (email: string, password: string) => void;
}

// Create the context
export const AuthContext = createContext<AuthContextProps | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    // Fetch user profile on component mount
    const token = getToken();
    if (token) {
      getProfile(token)
        .then((userData) => setUser(userData))
        .catch((error) => console.error(error));
    }
  }, []);

  const login = (email: string, password: string) => {
    loginUser({ email, password })
      .then((data) => {
        setToken(data.token);
        setUser(data.user);
        router.push("/dashboard");  // Redirect after successful login
      })
      .catch((error) => {
        console.error("Login failed:", error);
      });
  };

  return (
    <AuthContext.Provider value={{ user, login }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to use AuthContext
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};
