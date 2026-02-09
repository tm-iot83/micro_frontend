import { createContext, useContext, useState, useEffect } from "react";
import type { ReactNode } from "react";

type UserContextType = {
    isLoggedIn: boolean;
    email: string | null;
    login: (email: string, password: string) => void;
    logout: () => void;
};

const UserContext = createContext<UserContextType | undefined>(undefined);

type UserProviderProps = {
    children: ReactNode;
};

export function UserProvider({ children }: UserProviderProps) {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [email, setEmail] = useState<string | null>(null);

    // Check localStorage on mount
    useEffect(() => {
        const storedEmail = localStorage.getItem("email");
        if (storedEmail) {
            setEmail(storedEmail);
            setIsLoggedIn(true);
        }
    }, []);

    function login(email: string, password: string) {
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

    return (
        <UserContext.Provider value={{ isLoggedIn, email, login, logout }}>
            {children}
        </UserContext.Provider>
    );
}

export function useUser() {
    const context = useContext(UserContext);
    if (context === undefined) {
        throw new Error("useUser must be used within a UserProvider");
    }
    return context;
}