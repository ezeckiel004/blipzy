"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { User, authApi } from "@/lib/auth";
import { afterEffect } from "@/lib/deferred";

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name?: string) => Promise<{ email: string; message: string; isDirectLogin?: boolean }>;
  verifyEmail: (email: string, code: string) => Promise<void>;
  resendCode: (email: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Vérification initiale du token / de l'utilisateur
    const cancel = afterEffect(() => {
      const storedUser = localStorage.getItem("blipzy_user");
      const storedToken = localStorage.getItem("blipzy_token");

      if (storedUser && storedToken) {
        try {
          setUser(JSON.parse(storedUser));
        } catch {
          localStorage.removeItem("blipzy_user");
        }
      }

      // Validation avec l'API si le backend est actif
      if (storedToken) {
        authApi
          .getMe()
          .then((res) => {
            if (res?.user?.isEmailVerified) {
              setUser(res.user);
              localStorage.setItem("blipzy_user", JSON.stringify(res.user));
            } else {
              // Utilisateur non vérifié : révocation
              setUser(null);
              localStorage.removeItem("blipzy_token");
              localStorage.removeItem("blipzy_user");
            }
          })
          .catch(() => {
            // Token invalide ou backend déconnecté
          })
          .finally(() => {
            setIsLoading(false);
          });
      } else {
        setIsLoading(false);
      }
    });

    return cancel;
  }, []);

  const login = async (email: string, password: string) => {
    const res = await authApi.login({ email, password });
    if (res.accessToken) {
      localStorage.setItem("blipzy_token", res.accessToken);
    }
    if (res.user) {
      setUser(res.user);
      localStorage.setItem("blipzy_user", JSON.stringify(res.user));
    }
  };

  const register = async (email: string, password: string, name?: string) => {
    const res = await authApi.register({ email, password, name });
    if (res.tokens?.accessToken) {
      localStorage.setItem("blipzy_token", res.tokens.accessToken);
    }
    if (res.user) {
      setUser(res.user);
      localStorage.setItem("blipzy_user", JSON.stringify(res.user));
    }
    return {
      email: res.email || email,
      message: res.message,
      isDirectLogin: Boolean(res.tokens?.accessToken),
    };
  };

  const verifyEmail = async (email: string, code: string) => {
    const res = await authApi.verifyEmail({ email, code });
    if (res.accessToken) {
      localStorage.setItem("blipzy_token", res.accessToken);
    }
    if (res.user) {
      setUser(res.user);
      localStorage.setItem("blipzy_user", JSON.stringify(res.user));
    }
  };

  const resendCode = async (email: string) => {
    await authApi.resendCode({ email });
  };

  const logout = async () => {
    try {
      await authApi.logout();
    } catch {
      // Ignorer l'erreur réseau lors de la déconnexion
    } finally {
      setUser(null);
      localStorage.removeItem("blipzy_token");
      localStorage.removeItem("blipzy_user");
      window.location.href = "/login";
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user && user.isEmailVerified,
        login,
        register,
        verifyEmail,
        resendCode,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
