"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { anakDummy, pengawasDummy } from "./dummy-data";
import type { Anak, Pengawas } from "./dummy-data";

type UserRole = "anak" | "pengawas" | "admin" | null;

interface AuthState {
  role: UserRole;
  anakUser: Anak | null;
  pengawasUser: Pengawas | null;
  isLoggedIn: boolean;
  loginAnak: (pin: string) => boolean;
  loginPengawas: (email: string, password: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthState | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [role, setRole] = useState<UserRole>(null);
  const [anakUser, setAnakUser] = useState<Anak | null>(null);
  const [pengawasUser, setPengawasUser] = useState<Pengawas | null>(null);

  // Restore session from localStorage on mount
  useEffect(() => {
    try {
      const savedRole = localStorage.getItem("bijak_role") as UserRole;
      const savedUserId = localStorage.getItem("bijak_user_id");
      if (savedRole && savedUserId) {
        if (savedRole === "anak") {
          const anak = anakDummy.find((a) => a.id === savedUserId);
          if (anak) {
            setRole("anak");
            setAnakUser(anak);
          }
        } else {
          const pgw = pengawasDummy.find((p) => p.id === savedUserId);
          if (pgw) {
            setRole(pgw.role === "admin" ? "admin" : "pengawas");
            setPengawasUser(pgw);
          }
        }
      }
    } catch {
      // localStorage not available
    }
  }, []);

  const loginAnak = useCallback((pin: string): boolean => {
    const anak = anakDummy.find((a) => a.pin === pin);
    if (anak) {
      setRole("anak");
      setAnakUser(anak);
      setPengawasUser(null);
      try {
        localStorage.setItem("bijak_role", "anak");
        localStorage.setItem("bijak_user_id", anak.id);
      } catch { /* noop */ }
      return true;
    }
    return false;
  }, []);

  const loginPengawas = useCallback((email: string, _password: string): boolean => {
    const pgw = pengawasDummy.find((p) => p.email === email);
    if (pgw) {
      const r = pgw.role === "admin" ? "admin" : "pengawas";
      setRole(r);
      setPengawasUser(pgw);
      setAnakUser(null);
      try {
        localStorage.setItem("bijak_role", r);
        localStorage.setItem("bijak_user_id", pgw.id);
      } catch { /* noop */ }
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    setRole(null);
    setAnakUser(null);
    setPengawasUser(null);
    try {
      localStorage.removeItem("bijak_role");
      localStorage.removeItem("bijak_user_id");
    } catch { /* noop */ }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        role,
        anakUser,
        pengawasUser,
        isLoggedIn: role !== null,
        loginAnak,
        loginPengawas,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthState {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
