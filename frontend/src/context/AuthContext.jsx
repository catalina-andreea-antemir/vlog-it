import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

function readStored() {
    try {
        return JSON.parse(localStorage.getItem("auth")) ?? { user: null, token: null };
    } catch {
        return { user: null, token: null };
    }
}

export function AuthProvider({ children }) {
    const [auth, setAuth] = useState(readStored);

    function login(user, token) {
        const next = { user, token };
        localStorage.setItem("auth", JSON.stringify(next));
        setAuth(next);
    }

    function logout() {
        localStorage.removeItem("auth");
        setAuth({ user: null, token: null });
    }

    return (
        <AuthContext.Provider value={{ ...auth, isLoggedIn: !!auth.token, login, logout }}>
        {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}