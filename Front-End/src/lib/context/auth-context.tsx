'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService, type User, type LoginRequest } from '@/lib/services/auth.service';
import { useRouter } from 'next/navigation';

interface AuthContextType {
    isAuthenticated: boolean;
    isLoading: boolean;
    user: User | null;
    login: (identifier: string, password: string, realm?: string) => Promise<void>;
    logout: () => Promise<void>;
    refreshUser: (userId:string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [user, setUser] = useState<User | null>(null);
    const router = useRouter();

    useEffect(() => {
        // Check if user is logged in on mount
        const initializeAuth = async () => {
            const storedUser = authService.getStoredUser();
            const isExpired = authService.isTokenExpired();

            if (storedUser && !isExpired) {
                setIsAuthenticated(true);
                setUser(storedUser);

                // Optionally fetch fresh user data from API (don't block on this)
                authService.getCurrentUser(storedUser.id)
                    .then((response) => {
                        if (response.success && response.data) {
                            setUser(response.data);
                        }
                    })
                    .catch((error) => {
                        console.error('Failed to refresh user:', error);
                        // Don't logout on error, user might be offline
                    });
            } else if (storedUser && isExpired) {
                // Token expired, try to refresh
                try {
                    await authService.refreshToken();
                    const response = await authService.getCurrentUser(storedUser.id);
                    if (response.success && response.data) {
                        setUser(response.data);
                        setIsAuthenticated(true);
                    }
                } catch (error) {
                    // Refresh failed, clear auth state
                    console.error('Token refresh failed:', error);
                    setIsAuthenticated(false);
                    setUser(null);
                    authService.logout();
                }
            }

            setIsLoading(false);
        };

        initializeAuth();
    }, []);

    const login = async (identifier: string, password: string, realm: string = 'book-pandit'): Promise<void> => {
        setIsLoading(true);
        try {
            const credentials: LoginRequest = {
                identifier,
                password,
                realm,
            };

            const response = await authService.login(credentials);

            if (response.success && response.data) {
                setIsAuthenticated(true);
                setUser(response.data.user);

                // Determine redirect URL based on user roles
                const isAdmin = response.data.user.roles.some(role => 
                    role.includes('ADMIN') || role.includes('SUPER_ADMIN')
                );
                const redirectUrl = isAdmin ? '/admin/dashboard' : '/student/elearning';

                // Force full page redirect to avoid Next.js caching issues
                window.location.href = redirectUrl;
            } else {
                setIsLoading(false);
                throw new Error(response.message || 'Login failed');
            }
        } catch (error: any) {
            console.error('Login error:', error);
            setIsLoading(false);
            throw new Error(error.message || 'Login failed. Please check your credentials.');
        }
    };

    const logout = async (): Promise<void> => {
        setIsLoading(true);
        try {
            await authService.logout();
        } catch (error) {
            console.error('Logout error:', error);
        } finally {
            setIsAuthenticated(false);
            setUser(null);
            setIsLoading(false);
            router.push('/login');
        }
    };

    const refreshUser = async (userId:string): Promise<void> => {
        try {
            const response = await authService.getCurrentUser(userId);

            if (response.success && response.data) {
                setUser(response.data);
                setIsAuthenticated(true);
            }
        } catch (error) {
            console.error('Failed to refresh user:', error);
            // Don't logout on refresh failure, user might be offline
        }
    };

    return (
        <AuthContext.Provider value={{
            isAuthenticated,
            isLoading,
            user,
            login,
            logout,
            refreshUser,
        }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
