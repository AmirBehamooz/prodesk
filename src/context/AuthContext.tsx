import { createContext, useContext, useState, ReactNode } from "react";

type AuthContextValue = {
    isAuthenticated: boolean;
    login: () => void;
    logout: () => void;
};

const STORAGE_KEY = "prodesk_auth";

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function AuthProvider({ children }: { children: ReactNode }) {
    const [isAuthenticated, setIsAuthenticated] = useState(() => {
        return localStorage.getItem(STORAGE_KEY) === "true";
    });

    const login = () => {
        localStorage.setItem(STORAGE_KEY, "true");
        setIsAuthenticated(true);
    };

    const logout = () => {
        localStorage.removeItem(STORAGE_KEY);
        setIsAuthenticated(false);
    };

    return (
        <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuth must be used within AuthProvider");
    return ctx;
}

export { AuthProvider, useAuth };