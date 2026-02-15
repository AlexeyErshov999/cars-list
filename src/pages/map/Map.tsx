import React, { useEffect, useState } from 'react';
import { Button, Card, Row, Col, Space, Spin, Alert } from 'antd';
import { useAuth } from '@/app/providers/auth/AuthContext';
import { useNavigate } from 'react-router-dom';
import { ProtectedRoute } from '@/app/providers/auth/ProtectedRoute';
import { useAppDispatch, useAppSelector } from '@/app/store/hooks/reduxHooks';
import {
  fetchCars,
  selectAllCars,
  selectCarsLoading,
  selectCarsError,
  clearError
} from '@/app/store/slices/carSlice';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Фикс для иконок маркеров в react-leaflet
const iconUrl = 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png';
const iconShadowUrl = 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png';

// Настройка дефолтной иконки
let DefaultIcon = L.icon({
  iconUrl: iconUrl,
  shadowUrl: iconShadowUrl,
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

export const Map = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const cars = useAppSelector(selectAllCars);
  const isLoading = useAppSelector(selectCarsLoading);
  const isError = useAppSelector(selectCarsError);

  const [mapCenter, setMapCenter] = useState<[number, number]>([
    55.751244, 37.618423
  ]); // Москва по умолчанию
  const [mapZoom, setMapZoom] = useState(10);

  useEffect(() => {
    dispatch(fetchCars());
  }, [dispatch]);

  useEffect(() => {
    // Если есть машины с координатами, центрируем карту по первой машине
    const carsWithCoords = cars.filter((car) => car.latitude && car.longitude);
    if (carsWithCoords.length > 0) {
      setMapCenter([carsWithCoords[0].latitude, carsWithCoords[0].longitude]);
      setMapZoom(12);
    }
  }, [cars]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleRetry = () => {
    dispatch(clearError());
    dispatch(fetchCars());
  };

  // Фильтруем машины с координатами
  const carsWithCoordinates = cars.filter(
    (car) => car.latitude && car.longitude
  );
  const carsWithoutCoordinates = cars.filter(
    (car) => !car.latitude || !car.longitude
  );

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
          maxWidth: 1400,
          margin: '0 auto'
        }}
      >
        <Row
          justify='space-between'
          align='middle'
          style={{ marginBottom: 24 }}
        >
          <Col>
            <Space size='middle'>
              <Button onClick={() => navigate('/cars')}>К списку машин</Button>
            </Space>
          </Col>
          <Col>
            <Space>
              <Button type='primary' size='large' onClick={handleLogout}>
                Выход
              </Button>
            </Space>
          </Col>
        </Row>

        <Spin spinning={isLoading}>
          <Row gutter={[16, 16]}>
            <Col span={24}>
              <Card
                title={`Карта расположения машин`}
                style={{ marginBottom: 16, minWidth: 800 }}
              >
                {carsWithCoordinates.length > 0 ? (
                  <div
                    style={{
                      height: '600px',
                      width: '100%',
                      position: 'relative'
                    }}
                  >
                    <MapContainer
                      center={mapCenter}
                      zoom={mapZoom}
                      style={{ height: '100%', width: '100%' }}
                      scrollWheelZoom={true}
                    >
                      <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                        url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
                      />
                      {carsWithCoordinates.map((car) => (
                        <Marker
                          key={car.id}
                          position={[car.latitude, car.longitude]}
                        >
                          <Popup>
                            <div>
                              <strong>
                                {car.name} {car.model}
                              </strong>
                              <br />
                              Год: {car.year}
                              <br />
                              Цвет: {car.color}
                              <br />
                              Цена: {car.price.toLocaleString()} ₽
                            </div>
                          </Popup>
                        </Marker>
                      ))}
                    </MapContainer>
                  </div>
                ) : (
                  <Alert
                    message='Нет данных для отображения на карте'
                    description='Ни одна машина не имеет указанных координат'
                    type='warning'
                    showIcon
                  />
                )}
              </Card>
            </Col>

            {carsWithoutCoordinates.length > 0 && (
              <Col span={24}>
                <Card title='Машины без координат' size='small'>
                  <Space direction='vertical' style={{ width: '100%' }}>
                    {carsWithoutCoordinates.map((car) => (
                      <Alert
                        key={car.id}
                        message={`${car.name} ${car.model} (${car.year})`}
                        type='info'
                        showIcon
                        action={
                          <Button
                            size='small'
                            onClick={() => navigate(`/cars/${car.id}/edit`)}
                          >
                            Добавить координаты
                          </Button>
                        }
                      />
                    ))}
                  </Space>
                </Card>
              </Col>
            )}
          </Row>
        </Spin>
      </div>
    </ProtectedRoute>
  );
};
