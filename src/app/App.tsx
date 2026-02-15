import React from 'react';
import { AppRouter } from './providers/router/AppRouter';
import { AuthProvider } from './providers/auth/AuthContext';
import { Provider } from 'react-redux';
import { store } from './store/store';

export const App = () => {
  return (
    <Provider store={store}>
      <AuthProvider>
        <AppRouter />
      </AuthProvider>
    </Provider>
  );
};
