import { useState, useEffect } from 'react';
import { Card, Form, Input, Button, Row, Col, Avatar, Upload, Divider, Typography, App, Space, Badge, Grid, Tag } from 'antd';
import {
    UserOutlined,
    MailOutlined,
    PhoneOutlined,
    UploadOutlined,
    SaveOutlined,
    IdcardOutlined,
    CameraOutlined,
    ArrowLeftOutlined
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import authService from '../../../services/authService';
import { updateUser } from '../../../store/authSlice';

const { Title, Text } = Typography;

const AdminProfile = () => {
    const screens = Grid.useBreakpoint();
    const { message } = App.useApp();
    const isMobile = !screens.lg;
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const [admin, setAdmin] = useState(null);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const fetchProfile = async () => {
        try {
            const res = await authService.getProfile();
            if (res.success) {
                setAdmin(res.data);
                form.setFieldsValue(res.data);
            }
        } catch (err) {
            message.error('Data retrieval failed');
        } finally {
            setFetching(false);
        }
    };

    useEffect(() => {
        fetchProfile();
    }, []);

    const onFinish = async (values) => {
        setLoading(true);
        try {
            const res = await authService.updateProfile(values);
            if (res.success) {
                message.success('System profile updated');
                setAdmin(res.data);
                const localUser = JSON.parse(localStorage.getItem('user'));
                localStorage.setItem('user', JSON.stringify({ ...localUser, ...values }));
                dispatch(updateUser(values));
            }
        } catch (err) {
            message.error('Registry update failed');
        } finally {
            setLoading(false);
        }
    };

    if (fetching) return <div style={{ textAlign: 'center', padding: '100px' }}><Badge status="processing" text="Accessing Security Module..." /></div>;

    return (
        <div className="fade-in" style={{ maxWidth: 1000, margin: '0 auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 15, marginBottom: 30 }}>
                <Button
                    icon={<ArrowLeftOutlined />}
                    onClick={() => navigate(-1)}
                    style={{ borderRadius: 12, height: 45, width: 45, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                />
                <div>
                    <Title level={isMobile ? 4 : 3} style={{ margin: 0 }}>System Settings</Title>
                    <Text type="secondary">Manage your administrator profile and system preferences.</Text>
                </div>
            </div>

            <Row gutter={[24, 24]}>
                <Col xs={24} lg={8}>
                    <Card variant="borderless" style={{ textAlign: 'center', borderRadius: 24, boxShadow: '0 10px 30px rgba(0,0,0,0.03)' }}>
                        <div style={{ position: 'relative', display: 'inline-block' }}>
                            <Avatar size={isMobile ? 120 : 160} icon={<UserOutlined />} src={admin?.profilePhoto} style={{ border: '5px solid #f3f4f8' }} />
                            <Upload
                                showUploadList={false}
                                beforeUpload={(file) => {
                                    const isJpgOrPng = file.type === 'image/jpeg' || file.type === 'image/png';
                                    if (!isJpgOrPng) {
                                        message.error('You can only upload JPG/PNG file!');
                                        return false;
                                    }
                                    const isLt2M = file.size / 1024 / 1024 < 2;
                                    if (!isLt2M) {
                                        message.error('Image must smaller than 2MB!');
                                        return false;
                                    }
                                    const reader = new FileReader();
                                    reader.onload = async () => {
                                        setLoading(true);
                                        try {
                                            const res = await authService.updateProfile({ profilePhoto: reader.result });
                                            if (res.success) {
                                                message.success('Profile photo updated successfully');
                                                setAdmin(res.data);
                                                const localUser = JSON.parse(localStorage.getItem('user'));
                                                localStorage.setItem('user', JSON.stringify({ ...localUser, profilePhoto: reader.result }));
                                                dispatch(updateUser({ profilePhoto: reader.result }));
                                                // Trigger global state update if using Redux (optional since we setAdmin here)
                                            }
                                        } catch (err) {
                                            message.error('Failed to update profile photo');
                                        } finally {
                                            setLoading(false);
                                        }
                                    };
                                    reader.readAsDataURL(file);
                                    return false;
                                }}
                            >
                                <Button
                                    shape="circle"
                                    icon={<CameraOutlined />}
                                    style={{
                                        position: 'absolute',
                                        bottom: 10,
                                        right: 10,
                                        boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
                                        background: '#4c2fbc',
                                        color: '#fff',
                                        border: 'none',
                                        zIndex: 1
                                    }}
                                />
                            </Upload>
                        </div>
                        <div style={{ marginTop: 24 }}>
                            <Title level={4} style={{ margin: 0 }}>{admin?.name}</Title>
                            <Tag color="purple" style={{ marginTop: 8, borderRadius: 6 }}>{admin?.designation || 'Master Admin'}</Tag>
                        </div>
                        <Divider dashed />
                        <div style={{ textAlign: 'left', padding: '0 10px' }}>
                            <Text type="secondary" style={{ fontSize: 12, display: 'block', marginBottom: 5 }}>Verification Status</Text>
                            <Space direction="vertical" size={2}>
                                <Badge status="success" text="Identity Verified" />
                                <Badge status="success" text="Access Control: Level 1" />
                            </Space>
                        </div>
                    </Card>
                </Col>

                <Col xs={24} lg={16}>
                    <Card variant="borderless" style={{ borderRadius: 24, padding: isMobile ? 0 : 10 }}>
                        <Title level={4} style={{ marginBottom: 25, color: '#2e3a59', padding: isMobile ? '0 10px' : 0 }}>Personal Information</Title>
                        <Form form={form} layout="vertical" onFinish={onFinish} style={{ padding: isMobile ? '0 10px' : 0 }}>
                            <Row gutter={20}>
                                <Col span={24}>
                                    <Form.Item name="name" label={<Text strong>Full Identity Name</Text>} rules={[{ required: true }]}>
                                        <Input
                                            prefix={<UserOutlined style={{ color: '#4c2fbc' }} />}
                                            placeholder="System Master Name"
                                            style={{ height: 45, borderRadius: 12 }}
                                        />
                                    </Form.Item>
                                </Col>
                                <Col span={24}>
                                    <Form.Item name="email" label={<Text strong>Master Email Entry</Text>}>
                                        <Input
                                            prefix={<MailOutlined style={{ color: '#64748b' }} />}
                                            disabled
                                            style={{ height: 45, borderRadius: 12, border: '1px dashed #d9d9d9' }}
                                        />
                                        <Text type="secondary" style={{ fontSize: 11 }}>Read-only for core security integrity.</Text>
                                    </Form.Item>
                                </Col>
                                <Col xs={24} md={12}>
                                    <Form.Item name="phone" label={<Text strong>Contact Channel</Text>} rules={[{ pattern: /^\d{10}$/, message: 'Valid 10 digits required' }]}>
                                        <Input
                                            prefix={<PhoneOutlined style={{ color: '#4c2fbc' }} />}
                                            maxLength={10}
                                            placeholder="98XXXXXX"
                                            style={{ height: 45, borderRadius: 12 }}
                                        />
                                    </Form.Item>
                                </Col>
                                <Col xs={24} md={12}>
                                    <Form.Item name="designation" label={<Text strong>Access Designation</Text>}>
                                        <Input
                                            prefix={<IdcardOutlined style={{ color: '#4c2fbc' }} />}
                                            placeholder="e.g. Master Administrator"
                                            style={{ height: 45, borderRadius: 12 }}
                                        />
                                    </Form.Item>
                                </Col>
                            </Row>

                            <Divider orientation="right" />

                            <div style={{ textAlign: 'right' }}>
                                <Button
                                    type="primary"
                                    htmlType="submit"
                                    loading={loading}
                                    icon={<SaveOutlined />}
                                    style={{ height: 50, borderRadius: 12, padding: '0 40px', fontWeight: 600, width: isMobile ? '100%' : 'auto' }}
                                >
                                    Synchronize Profile
                                </Button>
                            </div>
                        </Form>
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default AdminProfile;
