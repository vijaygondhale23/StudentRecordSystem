import { useState, useEffect } from 'react';
import { Table, Button, Card, Space, Select, Tag, App, Typography, Input, Dropdown, Modal, Avatar, Row, Col, Grid } from 'antd';
import {
    SearchOutlined,
    EditOutlined,
    DeleteOutlined,
    MoreOutlined,
    TeamOutlined,
    ExportOutlined,
    UserOutlined,
    FilterOutlined,
    PlusOutlined
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import studentService from '../../../services/studentService';
import courseService from '../../../services/courseService';

const { Title, Text } = Typography;
const { Option } = Select;
const { useBreakpoint } = Grid;

const ViewStudents = () => {
    const screens = useBreakpoint();
    const { message, modal } = App.useApp();
    const isMobile = !screens.lg;
    const [students, setStudents] = useState([]);
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(false);
    const [selectedRowKeys, setSelectedRowKeys] = useState([]);
    const navigate = useNavigate();

    const [filters, setFilters] = useState({
        search: '',
        courseId: null,
        status: null
    });

    const [pagination, setPagination] = useState({
        current: 1,
        pageSize: 10,
        total: 0
    });

    const fetchCourses = async () => {
        try {
            const res = await courseService.getAllCourses();
            if (res.success) setCourses(res.data || []);
        } catch (err) {
            console.error('Course fetch error:', err);
        }
    };

    const fetchStudents = async (page = 1, pageSize = 10, currentFilters = filters) => {
        setLoading(true);
        try {
            const res = await studentService.getStudents({
                page,
                limit: pageSize,
                ...currentFilters
            });
            if (res.success) {
                setStudents(res.students || []);
                setPagination({
                    current: res.pagination?.page || 1,
                    pageSize: pageSize,
                    total: res.pagination?.total || 0
                });
            }
        } catch (err) {
            message.error('Data connection lost. Please try again.');
            console.error('Student fetch error:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCourses();
        fetchStudents();
    }, []);

    const handleTableChange = (newPagination) => {
        fetchStudents(newPagination.current, newPagination.pageSize);
    };

    const handleFilterChange = (key, value) => {
        const newFilters = { ...filters, [key]: value };
        setFilters(newFilters);
        fetchStudents(1, pagination.pageSize, newFilters);
    };

    const handleBulkStatus = async (status) => {
        try {
            await studentService.bulkUpdateStatus(selectedRowKeys, status);
            message.success(`Updated ${selectedRowKeys.length} records`);
            setSelectedRowKeys([]);
            fetchStudents(pagination.current, pagination.pageSize);
        } catch (err) {
            message.error('Action failed');
        }
    };

    const handleDelete = (id) => {
        modal.confirm({
            title: 'Deactivate record?',
            content: 'This will move the student to inactive status.',
            okText: 'Confirm',
            okType: 'danger',
            onOk: async () => {
                try {
                    await studentService.deleteStudent(id);
                    message.success('Record updated');
                    fetchStudents(pagination.current, pagination.pageSize);
                } catch (err) {
                    message.error('Operation failed');
                }
            }
        });
    };

    const columns = [
        {
            title: 'Student Detail',
            key: 'student',
            render: (_, record) => (
                <Space size="middle">
                    <Avatar
                        src={record.profilePhoto}
                        icon={<UserOutlined />}
                        style={{ background: '#f3f4f8', color: '#4c2fbc' }}
                        size={45}
                    />
                    <div>
                        <div style={{ fontWeight: 600, color: '#2e3a59' }}>{record.firstName} {record.lastName}</div>
                        <div style={{ fontSize: '12px', color: '#64748b' }}>{record.rollNumber}</div>
                    </div>
                </Space>
            )
        },
        {
            title: 'Current Course',
            dataIndex: ['courseId', 'courseName'],
            key: 'course',
            render: (name) => <Text strong>{name || 'Unassigned'}</Text>
        },
        {
            title: 'Contacts',
            key: 'contact',
            render: (_, record) => (
                <div>
                    <div>{record.phone}</div>
                    <div style={{ fontSize: '11px', color: '#64748b' }}>{record.email}</div>
                </div>
            )
        },
        {
            title: 'Session',
            dataIndex: 'academicYear',
            key: 'session',
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            render: (status) => {
                let color = 'default';
                if (status === 'Active') color = 'green';
                if (status === 'Inactive') color = 'volcano';
                if (status === 'Graduated') color = 'blue';
                return <Tag color={color} style={{ borderRadius: '6px', fontWeight: 500 }}>{status.toUpperCase()}</Tag>
            }
        },
        {
            title: 'Action',
            key: 'actions',
            render: (_, record) => (
                <Dropdown menu={{
                    items: [
                        { key: 'view', label: 'View Profile', icon: <TeamOutlined />, onClick: () => navigate(`/students/search?roll=${record.rollNumber}`) },
                        { key: 'edit', label: 'Update Info', icon: <EditOutlined /> },
                        { key: 'delete', label: 'Deactivate', icon: <DeleteOutlined />, danger: true, onClick: () => handleDelete(record._id) }
                    ]
                }} trigger={['click']}>
                    <Button type="text" icon={<MoreOutlined />} />
                </Dropdown>
            ),
        },
    ];

    const rowSelection = {
        selectedRowKeys,
        onChange: (keys) => setSelectedRowKeys(keys),
    };

    return (
        <div className="fade-in">
            <div style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', justifyContent: 'space-between', alignItems: isMobile ? 'flex-start' : 'center', marginBottom: 30, gap: 15 }}>
                <div>
                    <Title level={isMobile ? 4 : 3} style={{ margin: 0 }}>Student Records</Title>
                    <Text type="secondary">Manage your institutional student data efficiently.</Text>
                </div>
                <Space style={{ width: isMobile ? '100%' : 'auto', justifyContent: isMobile ? 'space-between' : 'flex-end' }}>
                    <Button icon={<ExportOutlined />} style={{ borderRadius: 10 }}>PDF</Button>
                    <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate('/students/register')}>Register</Button>
                </Space>
            </div>

            <Card variant="borderless" style={{ marginBottom: 24, borderRadius: 20 }}>
                <Row gutter={[20, 20]} align="middle">
                    <Col xs={24} md={8} lg={8}>
                        <Input
                            prefix={<SearchOutlined style={{ color: '#4c2fbc' }} />}
                            placeholder="Student Name or Roll Number"
                            allowClear
                            style={{ height: 45, borderRadius: 12 }}
                            onChange={(e) => handleFilterChange('search', e.target.value)}
                        />
                    </Col>
                    <Col xs={12} md={6} lg={6}>
                        <Select
                            placeholder="All Courses"
                            style={{ width: '100%', height: 45 }}
                            allowClear
                            suffixIcon={<FilterOutlined />}
                            onChange={(v) => handleFilterChange('courseId', v)}
                        >
                            {courses.map(c => <Option key={c._id} value={c._id}>{c.courseName}</Option>)}
                        </Select>
                    </Col>
                    <Col xs={12} md={5} lg={5}>
                        <Select
                            placeholder="All Status"
                            style={{ width: '100%', height: 45 }}
                            allowClear
                            onChange={(v) => handleFilterChange('status', v)}
                        >
                            <Option value="Active">Active Only</Option>
                            <Option value="Inactive">Inactive Only</Option>
                            <Option value="Graduated">Graduated</Option>
                        </Select>
                    </Col>
                    <Col xs={24} md={5} lg={5} style={{ textAlign: isMobile ? 'left' : 'right' }}>
                        {selectedRowKeys.length > 0 && (
                            <Dropdown menu={{
                                items: [
                                    { key: 'active', label: 'Set as Active', onClick: () => handleBulkStatus('Active') },
                                    { key: 'inactive', label: 'Set as Inactive', onClick: () => handleBulkStatus('Inactive') },
                                ]
                            }}>
                                <Button type="primary" ghost style={{ height: 45, borderRadius: 12, width: isMobile ? '100%' : 'auto' }}>
                                    Bulk Actions ({selectedRowKeys.length})
                                </Button>
                            </Dropdown>
                        )}
                    </Col>
                </Row>
            </Card>

            <Table
                rowSelection={rowSelection}
                columns={columns}
                dataSource={students}
                rowKey="_id"
                loading={loading}
                scroll={{ x: 1000 }}
                pagination={{
                    ...pagination,
                    showSizeChanger: true,
                    style: { marginTop: 20 },
                    placement: 'bottomCenter'
                }}
                onChange={handleTableChange}
                style={{ background: '#fff', borderRadius: 20, overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.03)' }}
            />
        </div>
    );
};

export default ViewStudents;
