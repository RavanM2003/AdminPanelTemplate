import { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  getResetState,
  getStoredSession,
  initializeAuthStore,
  loginUser,
  logoutUser,
  registerUser,
  requestPasswordReset,
  resetPassword,
} from "@/lib/auth-service";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    initializeAuthStore();
    const session = getStoredSession();
    setUser(session?.user ?? null);
    setIsLoading(false);
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isLoading,
      async login(payload) {
        const nextUser = await loginUser(payload);
        setUser(nextUser);
        return nextUser;
      },
      async register(payload) {
        return registerUser(payload);
      },
      async requestPasswordReset(email) {
        return requestPasswordReset(email);
      },
      async resetPassword(payload) {
        return resetPassword(payload);
      },
      logout() {
        logoutUser();
        setUser(null);
      },
      getResetState,
    }),
    [user, isLoading],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
