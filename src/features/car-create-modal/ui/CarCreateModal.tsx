import React from 'react';
import { Modal, Form, Input, InputNumber, Button, Space, message } from 'antd';
import { useAppDispatch, useAppSelector } from '@/app/store/hooks/reduxHooks';
import { addCar, selectCarsLoading } from '@/app/store/slices/carSlice';
import { UpdateCar } from '@/shared/types';

interface UserCreateModalProps {
  open: boolean;
  onCancel: () => void;
}

export const CarCreateModal: React.FC<UserCreateModalProps> = ({
  open,
  onCancel
}) => {
  const [form] = Form.useForm();
  const dispatch = useAppDispatch();
  const isLoading = useAppSelector(selectCarsLoading);

  const handleFinish = async (values: UpdateCar) => {
    try {
      // Генерируем случайные координаты для машины
      const newCar = {
        ...values,
        latitude: Math.random() * 180 - 90,
        longitude: Math.random() * 360 - 180
      };

      // addCar не возвращает промис, это просто action
      dispatch(addCar(newCar));
      message.success('Машина успешно создана!');
      form.resetFields();
      onCancel();
    } catch (error) {
      message.error('Ошибка при создании машины');
    }
  };

  const handleCancel = () => {
    form.resetFields();
    onCancel();
  };

  // Функция для форматирования цены
  const formatPrice = (value: number | undefined) => {
    if (!value) return '';
    return `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };

  // Функция для парсинга цены
  const parsePrice = (value: string | undefined) => {
    if (!value) return 0;
    return Number(value.replace(/\$\s?|(,*)/g, ''));
  };

  return (
    <Modal
      title='Создание машины'
      open={open}
      onCancel={handleCancel}
      footer={null}
      width={500}
    >
      <Form
        form={form}
        layout='vertical'
        onFinish={handleFinish}
        style={{ marginTop: 24 }}
        disabled={isLoading}
      >
        <Form.Item
          name='name'
          label='Название'
          rules={[
            { required: true, message: 'Введите название машины' },
            { min: 2, message: 'Минимум 2 символа' }
          ]}
        >
          <Input size='large' />
        </Form.Item>

        <Form.Item
          name='model'
          label='Модель'
          rules={[{ required: true, message: 'Введите модель машины' }]}
        >
          <Input size='large' />
        </Form.Item>

        <Form.Item
          name='year'
          label='Год выпуска'
          rules={[{ required: true, message: 'Введите год выпуска' }]}
        >
          <InputNumber
            size='large'
            min={1900}
            max={new Date().getFullYear() + 1}
            style={{ width: '100%' }}
          />
        </Form.Item>

        <Form.Item
          name='color'
          label='Цвет'
          rules={[{ required: true, message: 'Введите цвет машины' }]}
        >
          <Input size='large' />
        </Form.Item>

        <Form.Item
          name='price'
          label='Цена'
          rules={[{ required: true, message: 'Введите цену машины' }]}
        >
          <InputNumber<number>
            size='large'
            min={0}
            style={{ width: '100%' }}
            formatter={formatPrice}
            parser={parsePrice}
          />
        </Form.Item>

        <Form.Item style={{ marginTop: 32, marginBottom: 0 }}>
          <Space style={{ width: '100%', justifyContent: 'flex-end' }}>
            <Button onClick={handleCancel} disabled={isLoading}>
              Отмена
            </Button>
            <Button type='primary' htmlType='submit' loading={isLoading}>
              Создать
            </Button>
          </Space>
        </Form.Item>
      </Form>
    </Modal>
  );
};
