import React, { createContext, useContext, useState, useCallback } from 'react';
import type { User, IdTokenResult } from 'firebase/auth'; 

interface MockAuthContextType {
    currentUser: User | null;
    login: (email: string) => void;
    signOut: () => void;
}

const mockUser = (email: string): User => ({
    uid: 'mock-user-12345',
    email: email,
    displayName: 'Mock User',
    emailVerified: true,
    isAnonymous: false,
    phoneNumber: null,
    photoURL: null,
    providerData: [],
    refreshToken: 'mock-refresh-token',
    tenantId: null,
    providerId: 'mock-provider',
    metadata: {
        creationTime: new Date().toISOString(),
        lastSignInTime: new Date().toISOString(),
    },
    toJSON: () => ({}),
    delete: function (): Promise<void> {
        throw new Error('Function not implemented.');
    },
    getIdToken: function (_forceRefresh?: boolean): Promise<string> {
        throw new Error('Function not implemented.');
    },
    getIdTokenResult: function (_forceRefresh?: boolean): Promise<IdTokenResult> {
        throw new Error('Function not implemented.');
    },
    reload: function (): Promise<void> {
        throw new Error('Function not implemented.');
    }
});

const MockAuthContext = createContext<MockAuthContextType | undefined>(undefined);

export const useAuth = () => {
    const context = useContext(MockAuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within a MockAuthProvider');
    }
    return context;
};

export const MockAuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [currentUser, setCurrentUser] = useState<User | null>(null);

    const login = useCallback((email: string) => {
        setCurrentUser(mockUser(email));
    }, []);

    const signOut = useCallback(() => {
        setCurrentUser(null);
    }, []);

    const value = {
        currentUser,
        login,
        signOut,
    };

    return (
        <MockAuthContext.Provider value={value}>
            {children}
        </MockAuthContext.Provider>
    );
};