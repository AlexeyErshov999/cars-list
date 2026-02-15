import React, { useState, useEffect } from 'react';
import { List, Button, Card, Row, Col, Space, Spin, Alert } from 'antd';
import { useAuth } from '@/app/providers/auth/AuthContext';
import { useNavigate } from 'react-router-dom';
import { UserListItem } from '@/entities/car/ui/CarListItem';
import { CarEditModal } from '@/features/car-edit-modal/ui/CarEditModal';
import { CarCreateModal } from '@/features/car-create-modal/ui/CarCreateModal';
import { Car } from '@/shared/types';
import { ProtectedRoute } from '@/app/providers/auth/ProtectedRoute';
import { useAppDispatch, useAppSelector } from '@/app/store/hooks/reduxHooks';
import {
  fetchCars,
  selectAllCars,
  selectCarsLoading,
  selectCarsError,
  clearError
} from '@/app/store/slices/carSlice';

export const Cars = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const cars = useAppSelector(selectAllCars);
  const isLoading = useAppSelector(selectCarsLoading);
  const isError = useAppSelector(selectCarsError);

  const [editingCar, setEditingCar] = useState<Car | null>(null);
  const [isCreateModalVisible, setIsCreateModalVisible] = useState(false);

  useEffect(() => {
    dispatch(fetchCars());
  }, [dispatch]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleCarClick = (car: Car) => {
    setEditingCar(car);
  };

  const handleCloseEditModal = () => {
    setEditingCar(null);
  };

  const handleRetry = () => {
    dispatch(clearError());
    dispatch(fetchCars());
  };

  if (isError) {
    return (
      <ProtectedRoute>
        <div style={{ padding: '24px', maxWidth: 1200, margin: '0 auto' }}>
          <Alert
            message='Ошибка загрузки данных'
            description={isError}
            type='error'
            showIcon
            action={
              <Button size='small' onClick={handleRetry}>
                Повторить
              </Button>
            }
          />
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <div
        style={{
          padding: '24px',
          maxWidth: 1200,
          minWidth: 1000,
          margin: '0 auto'
        }}
      >
        <Row justify='end' align='middle' style={{ marginBottom: 32 }}>
          <Col>
            <Space>
              <Button type='primary' size='large' onClick={handleLogout}>
                Выход
              </Button>
            </Space>
          </Col>
        </Row>

        <Spin spinning={isLoading}>
          <Card style={{ marginBottom: 24 }}>
            <List
              itemLayout='horizontal'
              dataSource={cars}
              renderItem={(car) => (
                <UserListItem
                  key={car.id}
                  car={car}
                  onClick={handleCarClick}
                />
              )}
            />
          </Card>
        </Spin>

        <Button
          type='primary'
          onClick={() => setIsCreateModalVisible(true)}
          size='large'
        >
          Создать машину
        </Button>

        <CarEditModal
          car={editingCar}
          open={!!editingCar}
          onCancel={handleCloseEditModal}
        />

        <CarCreateModal
          open={isCreateModalVisible}
          onCancel={() => setIsCreateModalVisible(false)}
        />
      </div>
    </ProtectedRoute>
  );
};
