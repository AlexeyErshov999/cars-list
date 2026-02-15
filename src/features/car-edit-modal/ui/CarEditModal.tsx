import React from 'react';
import { Modal, Form, Input, Button, Space, Typography, message } from 'antd';
import { User } from '@/features/types';
import { useAppDispatch, useAppSelector } from '@/app/store/hooks/reduxHooks';
import {
  updateCar,
  deleteCar,
  selectCarsLoading
} from '@/app/store/slices/carSlice';
import { Car } from '@/shared/types';

const { Text } = Typography;

interface CarEditModalProps {
  car: Car | null;
  open: boolean;
  onCancel: () => void;
}

export const CarEditModal: React.FC<CarEditModalProps> = ({
  car,
  open,
  onCancel
}) => {
  const [form] = Form.useForm();
  const dispatch = useAppDispatch();
  const isLoading = useAppSelector(selectCarsLoading);

  React.useEffect(() => {
    if (car && open) {
      form.setFieldsValue({
        id: car.id,
        name: car.name,
        model: car.model,
        year: car.year,
        color: car.color,
        price: car.price,
        latitude: car.latitude,
        longitude: car.longitude
      });
    }
  }, [car, open, form]);

  const handleSave = async () => {
    if (!car) return;

    try {
      const values = await form.validateFields();

      // Обновляем машину с сохранением координат
      const updatedCar = {
        id: car.id,
        name: values.name,
        model: values.model,
        year: values.year,
        color: values.color,
        price: values.price,
        latitude: car.latitude, // сохраняем существующие координаты
        longitude: car.longitude
      };

      dispatch(updateCar(updatedCar));
      message.success('Изменения сохранены');
      form.resetFields();
      onCancel();
    } catch (error) {
      console.error('Error saving car:', error);
      message.error('Ошибка при сохранении');
    }
  };

  const handleDelete = async () => {
    if (!car) return;

    Modal.confirm({
      title: 'Удалить машину?',
      content: `Вы уверены, что хотите удалить машину ${car.name} ${car.model}?`,
      okText: 'Удалить',
      okType: 'primary',
      cancelText: 'Отмена',
      onOk: async () => {
        try {
          dispatch(deleteCar(car.id));
          message.success('Машина удалена');
          onCancel();
        } catch (error) {
          message.error('Ошибка при удалении');
        }
      }
    });
  };

  const handleCancel = () => {
    form.resetFields();
    onCancel();
  };

  return (
    <Modal
      title='Редактирование машины'
      open={open}
      onCancel={handleCancel}
      footer={null}
      width={500}
    >
      {car && (
        <Form
          form={form}
          layout='vertical'
          style={{ marginTop: 24 }}
          disabled={isLoading}
        >
          <Form.Item name='id' label='ID'>
            <Input disabled />
          </Form.Item>

          <Form.Item
            name='name'
            label='Название'
            rules={[
              { required: true, message: 'Введите название машины' },
              { min: 2, message: 'Минимум 2 символа' },
              { max: 50, message: 'Максимум 50 символов' }
            ]}
          >
            <Input placeholder='Введите название' />
          </Form.Item>

          <Form.Item
            name='price'
            label='Цена'
            rules={[{ required: true, message: 'Введите цену машины' }]}
          >
            <Input type='number' placeholder='Введите цену' />
          </Form.Item>

          <Form.Item style={{ marginTop: 32, marginBottom: 0 }}>
            <Space style={{ width: '100%', justifyContent: 'space-between' }}>
              <Button type='primary' onClick={handleDelete} loading={isLoading}>
                Удалить
              </Button>

              <Space>
                <Button type='primary' onClick={handleSave} loading={isLoading}>
                  Сохранить
                </Button>
                <Button type='primary' onClick={handleCancel}>
                  Отмена
                </Button>
              </Space>
            </Space>
          </Form.Item>
        </Form>
      )}
    </Modal>
  );
};
