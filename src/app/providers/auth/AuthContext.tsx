import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { STATIC_TOKEN } from '@/shared/config/auth';
import { message } from 'antd';

export interface LoginData {
    username: string;
    password: string;
}

interface AuthContextType {
    isAuthenticated: boolean;
    token: string | null;
    login: (data: LoginData) => Promise<void>;
    logout: () => void;
    isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
    const [token, setToken] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);

    const [messageApi, contextHolder] = message.useMessage();

    useEffect(() => {
        const storedToken = localStorage.getItem('auth_token');
        if (storedToken) {
            setToken(storedToken);
            setIsAuthenticated(true);
        }
        setIsLoading(false);
    }, []);

    const login = async (data: LoginData): Promise<void> => {
        setIsLoading(true);

        try {
            // Имитирую задержку сети
            await new Promise(resolve => setTimeout(resolve, 2000));

            if (data.username === "admin" && data.password === 'admin') {
                localStorage.setItem('auth_token', STATIC_TOKEN);
                setToken(STATIC_TOKEN);
                setIsAuthenticated(true);

                messageApi.success('Успешный вход!');
                return;
            }

            messageApi.error('Неверный логин или пароль');
            throw new Error('Invalid credentials');

        } catch (error) {
            console.error('Login error:', error);
            throw error;
        } finally {
            setIsLoading(false);
        }
    };

    const logout = () => {
        localStorage.removeItem('auth_token');
        setToken(null);
        setIsAuthenticated(false);
        messageApi.info('Вы вышли из системы');
    };

    return (
        <AuthContext.Provider value={{ isAuthenticated, token, login, logout, isLoading }}>
            {contextHolder}
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth context error');
    }
    return context;
};
