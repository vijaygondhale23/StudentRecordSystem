import { useState, useEffect } from 'react';
import { Table, Button, Card, Space, Modal, Form, Input, Select, Tag, App, Typography, Row, Col, Avatar, Grid, Divider } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, BookOutlined, FieldTimeOutlined, MoreOutlined } from '@ant-design/icons';
import courseService from '../../services/courseService';

const { Title, Text } = Typography;
const { Option } = Select;

const Courses = () => {
    const screens = Grid.useBreakpoint();
    const { message, modal } = App.useApp();
    const isMobile = !screens.lg;
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);
    const [editingCourse, setEditingCourse] = useState(null);
    const [form] = Form.useForm();

    const [pagination, setPagination] = useState({
        current: 1,
        pageSize: 10,
        total: 0
    });

    const fetchCourses = async (page = 1, pageSize = 10) => {
        setLoading(true);
        try {
            const res = await courseService.getCourses({ page, limit: pageSize });
            if (res.success) {
                setCourses(res.courses || []);
                setPagination({
                    current: res.pagination?.page || 1,
                    pageSize: pageSize,
                    total: res.pagination?.total || 0
                });
            }
        } catch (err) {
            message.error('Failed to load course registry');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCourses();
    }, []);

    const handleTableChange = (newPagination) => {
        fetchCourses(newPagination.current, newPagination.pageSize);
    };

    const handleAdd = () => {
        setEditingCourse(null);
        form.resetFields();
        setModalVisible(true);
    };

    const handleEdit = (record) => {
        setEditingCourse(record);
        form.setFieldsValue(record);
        setModalVisible(true);
    };

    const handleDelete = (id) => {
        modal.confirm({
            title: 'Move to inactive?',
            content: 'This will hide the course from active student enrollment.',
            okText: 'Deactivate',
            okType: 'danger',
            onOk: async () => {
                try {
                    await courseService.deleteCourse(id);
                    message.success('Course status updated');
                    fetchCourses(pagination.current);
                } catch (err) {
                    message.error('Could not complete action');
                }
            },
        });
    };

    const onFinish = async (values) => {
        try {
            if (editingCourse) {
                await courseService.updateCourse(editingCourse._id, values);
                message.success('Course registry updated');
            } else {
                await courseService.createCourse(values);
                message.success('New course established');
            }
            setModalVisible(false);
            fetchCourses(pagination.current);
        } catch (err) {
            message.error(err.response?.data?.error || 'Registry update failed');
        }
    };

    const columns = [
        {
            title: 'Academic Course',
            key: 'course',
            render: (_, record) => (
                <Space size="middle">
                    <Avatar shape="square" size={45} icon={<BookOutlined />} style={{ background: '#f3f4f8', color: '#4c2fbc', borderRadius: 10 }} />
                    <div>
                        <div style={{ fontWeight: 600, color: '#2e3a59' }}>{record.courseName}</div>
                        <div style={{ fontSize: '12px', color: '#64748b' }}>Code: {record.courseCode}</div>
                    </div>
                </Space>
            )
        },
        {
            title: 'Duration',
            dataIndex: 'duration',
            key: 'duration',
            render: (d) => <Space><FieldTimeOutlined style={{ color: '#64748b' }} /> <span>{d}</span></Space>
        },
        {
            title: 'Enrollment Status',
            dataIndex: 'status',
            key: 'status',
            render: (status) => (
                <Tag color={status === 'Active' ? 'green' : 'volcano'} style={{ borderRadius: 6 }}>
                    {status?.toUpperCase()}
                </Tag>
            ),
        },
        {
            title: 'Action',
            key: 'actions',
            render: (_, record) => (
                <Space size="small">
                    <Button type="text" icon={<EditOutlined style={{ color: '#4c2fbc' }} />} onClick={() => handleEdit(record)} />
                    <Button type="text" icon={<DeleteOutlined style={{ color: '#f54394' }} />} danger onClick={() => handleDelete(record._id)} />
                </Space>
            ),
        },
    ];

    return (
        <div className="fade-in">
            <div style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', justifyContent: 'space-between', alignItems: isMobile ? 'flex-start' : 'center', marginBottom: 30, gap: 15 }}>
                <div>
                    <Title level={isMobile ? 4 : 3} style={{ margin: 0 }}>Courses Repository</Title>
                    <Text type="secondary">Define and manage academic programs offered by the institution.</Text>
                </div>
                <Button type="primary" size="large" icon={<PlusOutlined />} onClick={handleAdd} style={{ height: 45, borderRadius: 12, width: isMobile ? '100%' : 'auto' }}>
                    New Program
                </Button>
            </div>

            <Card variant="borderless" styles={{ body: { padding: 0 } }} style={{ borderRadius: 20, overflow: 'hidden' }}>
                <Table
                    columns={columns}
                    dataSource={courses}
                    rowKey="_id"
                    loading={loading}
                    pagination={{ ...pagination, placement: 'bottomCenter' }}
                    onChange={handleTableChange}
                    size="middle"
                    scroll={{ x: 800 }}
                />
            </Card>

            <Modal
                title={<Title level={4} style={{ margin: 0 }}>{editingCourse ? 'Update Course Details' : 'Establish New Program'}</Title>}
                open={modalVisible}
                onCancel={() => setModalVisible(false)}
                footer={null}
                destroyOnClose
                centered
                width={isMobile ? '95%' : 600}
                style={{ borderRadius: 24 }}
            >
                <Form form={form} layout="vertical" onFinish={onFinish} initialValues={{ status: 'Active' }} style={{ padding: '20px 0' }}>
                    <Row gutter={16}>
                        <Col span={24}>
                            <Form.Item
                                name="courseName"
                                label={<Text strong>Program Name</Text>}
                                rules={[{ required: true, message: 'Required' }]}
                            >
                                <Input placeholder="e.g. B.Tech Computer Science" style={{ height: 45, borderRadius: 10 }} />
                            </Form.Item>
                        </Col>
                        <Col xs={24} md={12}>
                            <Form.Item
                                name="courseCode"
                                label={<Text strong>Program Code</Text>}
                                rules={[{ required: true, message: 'Required' }]}
                            >
                                <Input placeholder="e.g. CS101" disabled={!!editingCourse} style={{ height: 45, borderRadius: 10 }} />
                            </Form.Item>
                        </Col>
                        <Col xs={24} md={12}>
                            <Form.Item
                                name="duration"
                                label={<Text strong>Total Duration</Text>}
                                rules={[{ required: true, message: 'Required' }]}
                            >
                                <Input placeholder="e.g. 4 Years" style={{ height: 45, borderRadius: 10 }} />
                            </Form.Item>
                        </Col>
                        <Col span={24}>
                            <Form.Item name="status" label={<Text strong>Market Status</Text>}>
                                <Select style={{ height: 45 }}>
                                    <Option value="Active">Open for Registry</Option>
                                    <Option value="Inactive">Closed / Paused</Option>
                                </Select>
                            </Form.Item>
                        </Col>
                        <Col span={24}>
                            <Form.Item name="description" label={<Text strong>Program Description (Optional)</Text>}>
                                <Input.TextArea rows={4} style={{ borderRadius: 12 }} placeholder="Brief overview of the curriculum..." />
                            </Form.Item>
                        </Col>
                    </Row>

                    <Divider style={{ margin: '15px 0 25px' }} />

                    <div style={{ textAlign: 'right' }}>
                        <Space>
                            <Button onClick={() => setModalVisible(false)} size="large" style={{ borderRadius: 10 }}>Cancel</Button>
                            <Button type="primary" htmlType="submit" size="large" style={{ borderRadius: 10, minWidth: 120 }}>
                                {editingCourse ? 'Save Changes' : 'Create Program'}
                            </Button>
                        </Space>
                    </div>
                </Form>
            </Modal>
        </div>
    );
};

export default Courses;
