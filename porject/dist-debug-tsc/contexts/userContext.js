import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useContext, useState, useEffect } from "react";
const UserContext = createContext(undefined);
export function UserProvider({ children }) {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [email, setEmail] = useState(null);
    // Check localStorage on mount
    useEffect(() => {
        const storedEmail = localStorage.getItem("email");
        if (storedEmail) {
            setEmail(storedEmail);
            setIsLoggedIn(true);
        }
    }, []);
    function login(email, password) {
        if (!email || !password) {
            alert("Please fill in all fields");
            return;
        }
        localStorage.setItem("email", email);
        setEmail(email);
        setIsLoggedIn(true);
    }
    function logout() {
        localStorage.removeItem("email");
        setEmail(null);
        setIsLoggedIn(false);
    }
    return (_jsx(UserContext.Provider, { value: { isLoggedIn, email, login, logout }, children: children }));
}
export function useUser() {
    const context = useContext(UserContext);
    if (context === undefined) {
        throw new Error("useUser must be used within a UserProvider");
    }
    return context;
}
