import { useAuth } from "@/app/providers/auth/AuthContext";
import { Alert, Button, Card, Form, FormProps, Input, Spin } from 'antd';
import Title from "antd/es/typography/Title";
import React, { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Meta from 'antd/es/card/Meta';

type FieldType = {
  username: string;
  password: string;
};

export const Login = () => {
  const { login, isLoading, isAuthenticated } = useAuth(); // Добавляем isAuthenticated
  const navigate = useNavigate();
  const location = useLocation();
  const [form] = Form.useForm();

  const from = (location.state as any)?.from?.pathname || '/cars';

  useEffect(() => {
    if (isAuthenticated) {
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, from]);

  const onFinish: FormProps<FieldType>["onFinish"] = async (values) => {
    try {
      await login(values);
      // Навигация происходит автоматически в useEffect при изменении isAuthenticated
    } catch (error) {
      form.resetFields(['password']);
      const passwordInput = document.querySelector('input[type="password"]');
      if (passwordInput) (passwordInput as HTMLInputElement).focus();
    }
  };

  const onFinishFailed: FormProps<FieldType>["onFinishFailed"] = (errorInfo) => {
    console.log("Validation failed:", errorInfo);
  };

  // Показываем лоадер во время проверки авторизации
  if (isLoading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh'
      }}>
        <Spin size="large" />
      </div>
    );
  }

  // Если уже авторизован, ничего не рендерим (будет редирект)
  if (isAuthenticated) {
    return null;
  }

  return (
    <div
      style={{
        width: '100%',
        maxWidth: 400,
        margin: '0 auto',
        padding: '40px 20px'
      }}
    >
      <Title
        level={3}
        style={{
          textAlign: 'start',
          marginBottom: 40,
          fontWeight: 500
        }}
      >
        Авторизация
      </Title>

      <Form
        form={form}
        name='login'
        layout='vertical'
        size='large'
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
        autoComplete='off'
        disabled={isLoading}
      >
        <Form.Item<FieldType>
          name='username'
          rules={[
            { required: true, message: 'Пожалуйста, введите логин!' },
            { min: 3, message: 'Логин должен быть не менее 3 символов' }
          ]}
        >
          <Input placeholder='Логин' disabled={isLoading} />
        </Form.Item>

        <Form.Item<FieldType>
          name='password'
          rules={[
            { required: true, message: 'Пожалуйста, введите пароль!' },
            { min: 5, message: 'Пароль должен быть не менее 5 символов' }
          ]}
        >
          <Input.Password placeholder='Пароль' disabled={isLoading} />
        </Form.Item>

        <Form.Item
          style={{
            marginTop: 32,
            marginBottom: 0,
            display: 'flex',
            justifyContent: 'flex-end'
          }}
        >
          <Button
            type='primary'
            htmlType='submit'
            size='large'
            loading={isLoading}
            style={{
              height: 48,
              fontSize: 16
            }}
          >
            {isLoading ? 'Вход...' : 'Войти'}
          </Button>
        </Form.Item>

        <Alert
          message='Приветствую тебя, представитель компании Траектория. Чтобы войти в систему, используй данные ниже)'
          description={
            <div>
              <p>
                <strong>Логин:</strong> admin
              </p>
              <p>
                <strong>Пароль:</strong> admin
              </p>
            </div>
          }
          type='info'
          showIcon
          style={{
            marginTop: 24,
            backgroundColor: '#e6f7ff',
            border: '1px solid #91d5ff'
          }}
        />
      </Form>
    </div>
  );
};
