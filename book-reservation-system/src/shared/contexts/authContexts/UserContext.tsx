// UserContext.tsx
import React, { createContext, useContext, useState, ReactNode } from "react";

interface User {
    name: string;
    email: string;
    role: string; // e.g., "admin" or "user"
}

interface UserContextType {
    user: User | null;
    setUser: React.Dispatch<React.SetStateAction<User | null>>;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>({
        name: "Sample Johnson",
        email: "sample@example.com",
        role: "admin", // change to "user" to test non-admin view
    });

    return (
        <UserContext.Provider value={{ user, setUser }}>
            {children}
        </UserContext.Provider>
    );
};

// Custom hook for easy use
export const useUser = () => {
    const context = useContext(UserContext);
    if (!context) {
        throw new Error("useUser must be used within a UserProvider");
    }
    return context;
};
