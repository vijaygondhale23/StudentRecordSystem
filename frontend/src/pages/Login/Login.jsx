import { useState, useEffect } from 'react';
import { Form, Input, Button, Card, Checkbox, App, Typography, Layout } from 'antd';
import { UserOutlined, LockOutlined, BookOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { login, reset } from '../../store/authSlice';

const { Title, Text } = Typography;

const Login = () => {
    const { message } = App.useApp();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { user, isLoading, isError, isSuccess, message: authMessage } = useSelector(
        (state) => state.auth
    );

    useEffect(() => {
        if (isError) {
            message.error(authMessage);
        }

        if (isSuccess || user) {
            message.success('Welcome to SRS Admin');
            navigate('/');
        }

        dispatch(reset());
    }, [user, isError, isSuccess, authMessage, navigate, dispatch, message]);

    const onFinish = (values) => {
        dispatch(login(values));
    };

    return (
        <Layout style={{ minHeight: '100vh', background: '#f3f4f8', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <div className="fade-in" style={{ width: '100%', maxWidth: 450, padding: 20 }}>
                <div style={{ textAlign: 'center', marginBottom: 40 }}>
                    <div className="logo-icon" style={{ margin: '0 auto 15px', width: 60, height: 60, fontSize: 32, background: '#4c2fbc', color: '#fff' }}>
                        <BookOutlined style={{ fontSize: '32px' }} />
                    </div>
                    <Title level={2} style={{ margin: 0, color: '#2e3a59', fontWeight: 700 }}>SRS Dashboard</Title>
                    <Text type="secondary">Student Record Management System</Text>
                </div>

                <Card variant="borderless" style={{ borderRadius: 24, boxShadow: '0 10px 30px rgba(76, 47, 188, 0.05)' }}>
                    <div style={{ padding: '20px 10px' }}>
                        <Title level={4} style={{ marginBottom: 30, color: '#2e3a59' }}>Login to your account</Title>

                        <Form
                            name="login_form"
                            initialValues={{ remember: true }}
                            onFinish={onFinish}
                            size="large"
                            layout="vertical"
                        >
                            <Form.Item
                                name="email"
                                label={<Text strong style={{ fontSize: 13 }}>Email Address</Text>}
                                rules={[
                                    { required: true, message: 'Please input your Email!' },
                                    { type: 'email', message: 'Please enter a valid email!' },
                                ]}
                            >
                                <Input
                                    prefix={<UserOutlined style={{ color: '#4c2fbc' }} />}
                                    placeholder="admin@srs.com"
                                    style={{ borderRadius: 12, height: 50 }}
                                />
                            </Form.Item>

                            <Form.Item
                                name="password"
                                label={<Text strong style={{ fontSize: 13 }}>Password</Text>}
                                rules={[{ required: true, message: 'Please input your Password!' }]}
                            >
                                <Input.Password
                                    prefix={<LockOutlined style={{ color: '#4c2fbc' }} />}
                                    placeholder="Enter your password"
                                    style={{ borderRadius: 12, height: 50 }}
                                />
                            </Form.Item>

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                                <Form.Item name="remember" valuePropName="checked" noStyle>
                                    <Checkbox>Remember me</Checkbox>
                                </Form.Item>
                                <Button type="link" style={{ padding: 0, height: 'auto', fontWeight: 500, color: '#4c2fbc' }}>Forgot Password?</Button>
                            </div>

                            <Form.Item style={{ marginBottom: 10 }}>
                                <Button
                                    type="primary"
                                    htmlType="submit"
                                    block
                                    loading={isLoading}
                                    style={{ height: 50, borderRadius: 12, fontSize: 16, fontWeight: 600 }}
                                >
                                    Sign In
                                </Button>
                            </Form.Item>
                        </Form>

                        <div style={{ textAlign: 'center', marginTop: 20 }}>
                            <Text type="secondary" style={{ fontSize: '12px' }}>
                                Default Dev Access:<br />
                                <Text strong>admin@srs.com</Text> / <Text strong>Password@123</Text>
                            </Text>
                        </div>
                    </div>
                </Card>

                <div style={{ textAlign: 'center', marginTop: 30 }}>
                    <Text type="secondary" style={{ fontSize: 13 }}>© 2026 Admin Dashboard. All Rights Reserved.</Text>
                </div>
            </div>
        </Layout>
    );
};

export default Login;
