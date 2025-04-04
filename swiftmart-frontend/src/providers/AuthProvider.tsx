"use client";

import { createContext, useState, useEffect, ReactNode } from "react";
import { fetchUserProfile } from "@/services/auth";
import { getToken } from "@/lib/utils";

interface AuthContextType {
  user: any;
  loading: boolean;
  setUser: (user: any) => void;
}

export const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  setUser: () => {},
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const token = getToken();
        console.log("🔐 Loaded token:", token);

        if (!token) {
          console.warn("⚠️ No token found");
          return setLoading(false);
        }

        const userProfile = await fetchUserProfile(token);
        console.log("✅ Loaded user profile:", userProfile);
        setUser(userProfile);
      } catch (err: any) {
        console.error("❌ Error loading user profile:", err.message || err);
      } finally {
        setLoading(false);
      }
    };

    loadUser();
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};
