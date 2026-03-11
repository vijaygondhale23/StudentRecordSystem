import { useState } from 'react';
import { Card, Form, Input, Button, Typography, App, Alert, Space, Divider, Avatar, Grid } from 'antd';
import { LockOutlined, SaveOutlined, SafetyCertificateOutlined, SafetyOutlined, ArrowLeftOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import authService from '../../../services/authService';

const { Title, Text } = Typography;

const ChangePassword = () => {
    const screens = Grid.useBreakpoint();
    const { message } = App.useApp();
    const isMobile = !screens.lg;
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const onFinish = async (values) => {
        setLoading(true);
        try {
            await authService.changePassword(values.currentPassword, values.newPassword);
            message.success('System credentials synchronized');
            form.resetFields();
        } catch (err) {
            message.error(err.response?.data?.error || 'Authentication update failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fade-in" style={{ maxWidth: 700, margin: '0 auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 15, marginBottom: 30 }}>
                <Button
                    icon={<ArrowLeftOutlined />}
                    onClick={() => navigate(-1)}
                    style={{ borderRadius: 12, height: 45, width: 45, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                />
                <div>
                    <Title level={isMobile ? 4 : 3} style={{ margin: 0 }}>Access Control</Title>
                    <Text type="secondary">Rotate your system passwords regularly to maintain security integrity.</Text>
                </div>
            </div>

            <Card variant="borderless" style={{ borderRadius: 24, boxShadow: '0 10px 30px rgba(0,0,0,0.03)', overflow: 'hidden' }}>
                <div style={{ padding: isMobile ? '10px 5px' : '20px 10px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 15, marginBottom: 30, background: 'rgba(76, 47, 188, 0.05)', padding: '15px 20px', borderRadius: 16 }}>
                        {!isMobile && (
                            <div style={{ width: 45, height: 45, borderRadius: 12, background: '#4c2fbc', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <SafetyOutlined style={{ color: '#fff', fontSize: 20 }} />
                            </div>
                        )}
                        <div>
                            <Text strong style={{ color: '#4c2fbc', display: 'block' }}>Enhanced Security Protocol</Text>
                            <Text style={{ fontSize: 12, color: '#64748b' }}>Updating your password will trigger a re-authentication flow.</Text>
                        </div>
                    </div>

                    <Form form={form} layout="vertical" onFinish={onFinish}>
                        <Form.Item
                            name="currentPassword"
                            label={<Text strong>Current System Key</Text>}
                            rules={[{ required: true, message: 'Existing key required' }]}
                        >
                            <Input.Password
                                prefix={<LockOutlined style={{ color: '#4c2fbc' }} />}
                                placeholder="Verify current access key"
                                style={{ height: 45, borderRadius: 12 }}
                            />
                        </Form.Item>

                        <Divider dashed />

                        <Form.Item
                            name="newPassword"
                            label={<Text strong>New Security Sequence</Text>}
                            rules={[
                                { required: true, message: 'New sequence required' },
                                { min: 8, message: 'Minimum 8 units required' },
                                {
                                    pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                                    message: 'Sequence complexity insufficient (A-Z, 0-9, @#$)'
                                }
                            ]}
                        >
                            <Input.Password
                                prefix={<SafetyCertificateOutlined style={{ color: '#4c2fbc' }} />}
                                placeholder="Enter complex sequence"
                                style={{ height: 45, borderRadius: 12 }}
                            />
                        </Form.Item>

                        <Form.Item
                            name="confirmPassword"
                            label={<Text strong>Verify New Sequence</Text>}
                            dependencies={['newPassword']}
                            rules={[
                                { required: true, message: 'Verification required' },
                                ({ getFieldValue }) => ({
                                    validator(_, value) {
                                        if (!value || getFieldValue('newPassword') === value) {
                                            return Promise.resolve();
                                        }
                                        return Promise.reject(new Error('Sequences do not match'));
                                    },
                                }),
                            ]}
                        >
                            <Input.Password
                                prefix={<SafetyCertificateOutlined style={{ color: '#4c2fbc' }} />}
                                placeholder="Re-enter sequence"
                                style={{ height: 45, borderRadius: 12 }}
                            />
                        </Form.Item>

                        <div style={{ marginTop: 40, textAlign: 'right' }}>
                            <Button
                                type="primary"
                                htmlType="submit"
                                loading={loading}
                                icon={<SaveOutlined />}
                                style={{ height: 50, borderRadius: 12, padding: '0 50px', fontWeight: 600, width: isMobile ? '100%' : 'auto' }}
                            >
                                Secure Update
                            </Button>
                        </div>
                    </Form>
                </div>
            </Card>

            <div style={{ marginTop: 24, textAlign: 'center', padding: '0 20px' }}>
                <Text type="secondary" style={{ fontSize: 12 }}>
                    <SafetyOutlined /> System Note: All active sessions on other devices will be terminated upon a successful password rotation event to ensure account lockdown.
                </Text>
            </div>
        </div>
    );
};

export default ChangePassword;
