import React from 'react';
import { Route, Routes, Navigate } from 'react-router-dom';
import { RoutePath } from '@/shared/config/routeConfig';
import { NotExist } from '@/pages/not-exist/NotExist';
import { Suspense } from 'react';
import { Login } from '@/pages/login/Login';
import { Cars } from '@/pages/cars/Cars';
import { Map } from '@/pages/map/Map';
import { Spin } from 'antd';

export const AppRouter = () => (
  <Suspense fallback={<Spin size='large' />}>
    <Routes>
      <Route path={RoutePath.home} element={<Navigate to={RoutePath.cars} replace />} />
      <Route path={RoutePath.cars} element={<Cars />} />
      <Route path={RoutePath.login} element={<Login />} />
      <Route path={RoutePath.map} element={<Map />} />
      <Route path={RoutePath.not_exist} element={<NotExist />} />
    </Routes>
  </Suspense>
);
