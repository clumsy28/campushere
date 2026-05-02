/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { authService } from "../../services/authService";
import type { StudentProfile } from "../../types";

interface AuthContextValue {
  user: StudentProfile | null;
  loading: boolean;
  signIn: (studentNumber: string, password: string) => Promise<void>;
  signOut: () => void;
}

const STORAGE_KEY = "campusphere-auth";

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const hasStoredSession = window.localStorage.getItem(STORAGE_KEY) === "active";
  const [user, setUser] = useState<StudentProfile | null>(null);
  const [loading, setLoading] = useState(hasStoredSession);

  useEffect(() => {
    if (!hasStoredSession) {
      return;
    }

    authService
      .getSessionProfile()
      .then((profile) => {
        setUser(profile);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [hasStoredSession]);

  async function signIn(studentNumber: string, password: string) {
    const profile = await authService.login({ studentNumber, password });
    window.localStorage.setItem(STORAGE_KEY, "active");
    setUser(profile);
  }

  function signOut() {
    window.localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
}
