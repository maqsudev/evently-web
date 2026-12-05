import { createContext, useCallback, useContext, useEffect, useState } from "react";
import {
  apiRequest,
  clearTokens,
  getAccessToken,
  getRefreshToken,
  setTokens,
} from "../api/client";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const refreshUser = useCallback(async () => {
    if (!getAccessToken() && !getRefreshToken()) {
      setUser(null);
      return null;
    }

    try {
      const me = await apiRequest("/api/v1/auth/me/");
      setUser(me);
      return me;
    } catch {
      clearTokens();
      setUser(null);
      return null;
    }
  }, []);

  useEffect(() => {
    let active = true;

    async function restoreSession() {
      if (!getAccessToken() && !getRefreshToken()) {
        if (active) setLoading(false);
        return;
      }

      try {
        const me = await apiRequest("/api/v1/auth/me/");
        if (active) setUser(me);
      } catch {
        clearTokens();
        if (active) setUser(null);
      } finally {
        if (active) setLoading(false);
      }
    }

    restoreSession();

    const handleAuthCleared = () => setUser(null);
    window.addEventListener("auth:cleared", handleAuthCleared);

    return () => {
      active = false;
      window.removeEventListener("auth:cleared", handleAuthCleared);
    };
  }, []);

  const login = useCallback(async (email, password) => {
    const tokens = await apiRequest("/api/v1/auth/login/", {
      method: "POST",
      body: { email, password },
      skipAuth: true,
    });

    setTokens({ access: tokens.access, refresh: tokens.refresh });
    const me = await apiRequest("/api/v1/auth/me/");
    setUser(me);
    return me;
  }, []);

  const register = useCallback(async (payload) => {
    return apiRequest("/api/v1/auth/register/", {
      method: "POST",
      body: payload,
      skipAuth: true,
    });
  }, []);

  const logout = useCallback(() => {
    clearTokens();
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, loading, login, register, logout, refreshUser }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth faqat AuthProvider ichida ishlatilishi kerak.");
  }
  return ctx;
}
