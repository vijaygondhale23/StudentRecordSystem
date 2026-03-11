import { useState, useEffect } from 'react';
import { Table, Button, Card, Space, Modal, Form, Input, Select, InputNumber, App, Typography, Row, Col, Avatar, Tag, Grid } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, FilterOutlined, ReadOutlined, MoreOutlined } from '@ant-design/icons';
import subjectService from '../../services/subjectService';
import courseService from '../../services/courseService';

const { Title, Text } = Typography;
const { Option } = Select;

const Subjects = () => {
    const screens = Grid.useBreakpoint();
    const { message, modal } = App.useApp();
    const isMobile = !screens.lg;
    const [subjects, setSubjects] = useState([]);
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);
    const [editingSubject, setEditingSubject] = useState(null);
    const [selectedCourse, setSelectedCourse] = useState(null);
    const [form] = Form.useForm();

    const [pagination, setPagination] = useState({
        current: 1,
        pageSize: 10,
        total: 0
    });

    const fetchCourses = async () => {
        try {
            const res = await courseService.getAllCourses();
            if (res.success) {
                setCourses(res.data || []);
            }
        } catch (err) {
            console.error('Course load failed');
        }
    };

    const fetchSubjects = async (page = 1, pageSize = 10, courseId = selectedCourse) => {
        setLoading(true);
        try {
            const res = await subjectService.getSubjects({
                page,
                limit: pageSize,
                courseId: courseId || undefined
            });
            if (res.success) {
                setSubjects(res.subjects || []);
                setPagination({
                    current: res.pagination?.page || 1,
                    pageSize: pageSize,
                    total: res.pagination?.total || 0
                });
            }
        } catch (err) {
            message.error('Curriculum load failed');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCourses();
        fetchSubjects();
    }, []);

    const handleTableChange = (newPagination) => {
        fetchSubjects(newPagination.current, newPagination.pageSize);
    };

    const handleCourseFilter = (value) => {
        setSelectedCourse(value);
        fetchSubjects(1, pagination.pageSize, value);
    };

    const handleAdd = () => {
        setEditingSubject(null);
        form.resetFields();
        if (selectedCourse) {
            form.setFieldsValue({ courseId: selectedCourse });
        }
        setModalVisible(true);
    };

    const handleEdit = (record) => {
        setEditingSubject(record);
        form.setFieldsValue({
            ...record,
            courseId: record.courseId._id
        });
        setModalVisible(true);
    };

    const handleDelete = (id) => {
        modal.confirm({
            title: 'Remove Subject?',
            content: 'This will eliminate it from current curriculum track.',
            okText: 'Delete',
            okType: 'danger',
            onOk: async () => {
                try {
                    await subjectService.deleteSubject(id);
                    message.success('Subject removed');
                    fetchSubjects(pagination.current);
                } catch (err) {
                    message.error('Deletion failed');
                }
            },
        });
    };

    const onFinish = async (values) => {
        try {
            if (editingSubject) {
                await subjectService.updateSubject(editingSubject._id, values);
                message.success('Subject updated');
            } else {
                await subjectService.createSubject(values);
                message.success('New subject integrated');
            }
            setModalVisible(false);
            fetchSubjects(pagination.current);
        } catch (err) {
            message.error(err.response?.data?.error || 'Registry failed');
        }
    };

    const columns = [
        {
            title: 'Curriculum Subject',
            key: 'subject',
            render: (_, record) => (
                <Space size="middle">
                    <Avatar shape="circle" size={45} icon={<ReadOutlined />} style={{ background: '#f3f4f8', color: '#26d0ce' }} />
                    <div>
                        <div style={{ fontWeight: 600, color: '#2e3a59' }}>{record.subjectName}</div>
                        <div style={{ fontSize: '12px', color: '#64748b' }}>Code: {record.subjectCode}</div>
                    </div>
                </Space>
            )
        },
        {
            title: 'Academic Path',
            dataIndex: ['courseId', 'courseName'],
            key: 'course',
            render: (name) => <Text strong>{name}</Text>
        },
        {
            title: 'Credits',
            dataIndex: 'credits',
            key: 'credits',
            render: (c) => <Tag color="blue" style={{ borderRadius: 6 }}>{c} Credits</Tag>
        },
        {
            title: 'Sem',
            dataIndex: 'semester',
            key: 'semester',
            render: (s) => <Tag style={{ borderRadius: 6 }}>Semester {s}</Tag>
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
                    <Title level={isMobile ? 4 : 3} style={{ margin: 0 }}>Subject Catalog</Title>
                    <Text type="secondary">Organize and assign specialized topics to various academic programs.</Text>
                </div>
                <Space style={{ width: isMobile ? '100%' : 'auto', flexDirection: isMobile ? 'column' : 'row' }}>
                    <Select
                        placeholder="Filter by Course"
                        style={{ width: isMobile ? '100%' : 250, height: 45 }}
                        allowClear
                        onChange={handleCourseFilter}
                        suffixIcon={<FilterOutlined style={{ color: '#4c2fbc' }} />}
                    >
                        {courses.map(c => <Option key={c._id} value={c._id}>{c.courseName}</Option>)}
                    </Select>
                    <Button type="primary" size="large" icon={<PlusOutlined />} onClick={handleAdd} style={{ height: 45, borderRadius: 12, width: isMobile ? '100%' : 'auto' }}>
                        Add Subject
                    </Button>
                </Space>
            </div>

            <Card variant="borderless" styles={{ body: { padding: 0 } }} style={{ borderRadius: 20, overflow: 'hidden' }}>
                <Table
                    columns={columns}
                    dataSource={subjects}
                    rowKey="_id"
                    loading={loading}
                    pagination={pagination}
                    onChange={handleTableChange}
                    size="middle"
                    scroll={{ x: 1000 }}
                />
            </Card>

            <Modal
                title={<Title level={4} style={{ margin: 0 }}>{editingSubject ? 'Update Subject Track' : 'Add New Subject'}</Title>}
                open={modalVisible}
                onCancel={() => setModalVisible(false)}
                footer={null}
                destroyOnHidden
                centered
                width={isMobile ? '95%' : 600}
                style={{ borderRadius: 24 }}
            >
                <Form form={form} layout="vertical" onFinish={onFinish} style={{ padding: '20px 0' }}>
                    <Row gutter={20}>
                        <Col span={24}>
                            <Form.Item
                                name="courseId"
                                label={<Text strong>Assign to Academic Path</Text>}
                                rules={[{ required: true }]}
                            >
                                <Select placeholder="Select Program Path" style={{ height: 45 }}>
                                    {courses.map(c => <Option key={c._id} value={c._id}>{c.courseName}</Option>)}
                                </Select>
                            </Form.Item>
                        </Col>

                        <Col span={24}>
                            <Form.Item
                                name="subjectName"
                                label={<Text strong>Subject Title</Text>}
                                rules={[{ required: true }]}
                            >
                                <Input placeholder="e.g. Distributed Databases" style={{ height: 45, borderRadius: 10 }} />
                            </Form.Item>
                        </Col>

                        <Col xs={24} md={12}>
                            <Form.Item
                                name="subjectCode"
                                label={<Text strong>Subject Code</Text>}
                                rules={[{ required: true }]}
                            >
                                <Input placeholder="e.g. CS302" style={{ height: 45, borderRadius: 10 }} />
                            </Form.Item>
                        </Col>

                        <Col xs={24} md={12}>
                            <Row gutter={10}>
                                <Col span={12}>
                                    <Form.Item
                                        name="credits"
                                        label={<Text strong>Credits</Text>}
                                        initialValue={3}
                                    >
                                        <InputNumber min={1} max={10} style={{ width: '100%', height: 45, borderRadius: 10, display: 'flex', alignItems: 'center' }} />
                                    </Form.Item>
                                </Col>
                                <Col span={12}>
                                    <Form.Item
                                        name="semester"
                                        label={<Text strong>Semester</Text>}
                                        initialValue={1}
                                    >
                                        <InputNumber min={1} max={8} style={{ width: '100%', height: 45, borderRadius: 10, display: 'flex', alignItems: 'center' }} />
                                    </Form.Item>
                                </Col>
                            </Row>
                        </Col>

                        <Col span={24}>
                            <Form.Item name="description" label={<Text strong>Topic Overview (Optional)</Text>}>
                                <Input.TextArea rows={3} style={{ borderRadius: 12 }} placeholder="Details about units or modules..." />
                            </Form.Item>
                        </Col>
                    </Row>

                    <div style={{ height: 1, background: '#f0f0f0', margin: '20px 0' }} />

                    <div style={{ textAlign: 'right' }}>
                        <Space>
                            <Button onClick={() => setModalVisible(false)} size="large" style={{ borderRadius: 10 }}>Cancel</Button>
                            <Button type="primary" htmlType="submit" size="large" style={{ borderRadius: 10, minWidth: 120 }}>
                                {editingSubject ? 'Update Track' : 'Create Subject'}
                            </Button>
                        </Space>
                    </div>
                </Form>
            </Modal>
        </div>
    );
};

export default Subjects;
