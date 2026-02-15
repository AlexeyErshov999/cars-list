import React from 'react';
import { Avatar, List, Space, Typography } from 'antd';
import { formatDate } from '@/shared/lib/formatDate';
import { Car } from '@/shared/types';

const { Text } = Typography;

interface UserListItemProps {
  car: Car; // Тип меняется с User на Car, но название пропса остается
  onClick: (user: Car) => void; // Тип меняется, но название остается
}

export const UserListItem: React.FC<UserListItemProps> = ({ car, onClick }) => {
  const handleClick = () => {
    onClick(car);
  };

  // Форматируем цену
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <List.Item
      onClick={handleClick}
      style={{
        cursor: 'pointer',
        padding: '16px'
      }}
    >
      <List.Item.Meta
        avatar={
          <Avatar
            src={`https://api.dicebear.com/7.x/car/svg?seed=${car.id}`}
            size={64}
            style={{
              fontSize: 24,
              backgroundColor: car.color || '#f0f0f0'
            }}
          >
            {car.name.charAt(0)}
          </Avatar>
        }
        title={
          <Space direction='vertical' size={2} style={{ width: '100%' }}>
            <Space align='baseline'>
              <Text strong style={{ fontSize: 16, margin: 0 }}>
                {car.name} {car.model}
              </Text>
              <Text type='secondary' style={{ fontSize: 14 }}>
                {car.year}
              </Text>
            </Space>
            <Space split='•' size={4}>
              <Text type='secondary' style={{ fontSize: 12 }}>
                Цена: {formatPrice(car.price)}
              </Text>
            </Space>
          </Space>
        }
      />
    </List.Item>
  );
};
