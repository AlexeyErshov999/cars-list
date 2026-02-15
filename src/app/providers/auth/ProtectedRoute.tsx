import React, { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { Spin, Flex } from 'antd';

interface ProtectedRouteProps {
    children: ReactNode;
    redirectPath?: string;
    showLoader?: boolean;
}

export const ProtectedRoute = ({
    children,
    redirectPath = '/login',
    showLoader = true
}: ProtectedRouteProps) => {
    const { isAuthenticated, isLoading } = useAuth();
    const location = useLocation();

    if (isLoading && showLoader) {
        return (
            <Flex
                justify="center"
                align="center"
                style={{
                    width: '100%',
                    height: '100vh'
                }}
            >
                <Spin
                    size="large"
                    tip="Проверка авторизации..."
                />
            </Flex>
        );
    }

    if (!isAuthenticated) {
        return <Navigate to={redirectPath} state={{ from: location }} replace />;
    }

    return <>{children}</>;
};
