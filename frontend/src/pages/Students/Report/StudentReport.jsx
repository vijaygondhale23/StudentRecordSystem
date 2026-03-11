import { useState } from 'react';
import { Card, DatePicker, Row, Col, Button, Table, Typography, Space, App, Tag, Avatar, Grid } from 'antd';
import {
    FileSearchOutlined,
    FilePdfOutlined,
    FileExcelOutlined,
    CalendarOutlined,
    ArrowRightOutlined,
    UserOutlined
} from '@ant-design/icons';
import studentService from '../../../services/studentService';

const { Title, Text } = Typography;
const { RangePicker } = DatePicker;

const StudentReport = () => {
    const screens = Grid.useBreakpoint();
    const { message } = App.useApp();
    const isMobile = !screens.lg;
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [dateRange, setDateRange] = useState(null);

    const fetchReport = async () => {
        if (!dateRange) {
            message.warning('Please select a valid date range');
            return;
        }

        setLoading(true);
        try {
            const res = await studentService.getStudents({
                startDate: dateRange[0].format('YYYY-MM-DD'),
                endDate: dateRange[1].format('YYYY-MM-DD'),
                limit: 'all'
            });
            if (res.success) {
                setData(res.students || []);
                if (res.students.length === 0) {
                    message.info('No records found for this period');
                }
            }
        } catch (err) {
            message.error('Report generation failed');
        } finally {
            setLoading(false);
        }
    };

    const columns = [
        {
            title: 'Identification',
            key: 'rollNumber',
            render: (_, record) => (
                <Space>
                    <Avatar size="small" icon={<UserOutlined />} style={{ background: '#f3f4f8', color: '#64748b' }} />
                    <Text strong>{record.rollNumber}</Text>
                </Space>
            ),
            width: 180
        },
        {
            title: 'Full Name',
            key: 'name',
            render: (_, record) => <Text style={{ color: '#2e3a59', fontWeight: 500 }}>{record.firstName} {record.lastName}</Text>,
            width: 200
        },
        {
            title: 'Academic Course',
            dataIndex: ['courseId', 'courseName'],
            key: 'course',
            width: 200
        },
        {
            title: 'Registered On',
            dataIndex: 'admissionDate',
            key: 'date',
            render: (date) => (
                <Space><CalendarOutlined style={{ color: '#4c2fbc' }} /> {new Date(date).toLocaleDateString()}</Space>
            ),
            width: 150
        },
        {
            title: 'Email Address',
            dataIndex: 'email',
            key: 'email',
            width: 220
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            render: (status) => (
                <Tag color={status === 'Active' ? 'green' : 'blue'} style={{ borderRadius: 6 }}>{status?.toUpperCase()}</Tag>
            ),
            width: 120
        }
    ];

    return (
        <div className="fade-in">
            <div style={{ marginBottom: 30 }}>
                <Title level={isMobile ? 4 : 3} style={{ margin: 0 }}>Analytics & Reports</Title>
                <Text type="secondary">Generate comprehensive student enrollment data for any date range.</Text>
            </div>

            <Card variant="borderless" style={{ marginBottom: 30, borderRadius: 24, boxShadow: '0 10px 30px rgba(0,0,0,0.03)' }}>
                <Row gutter={[24, 24]} align="bottom">
                    <Col xs={24} md={12}>
                        <div style={{ marginBottom: 8 }}><Text strong>Admission Period Range</Text></div>
                        <RangePicker
                            style={{ width: '100%', height: 45, borderRadius: 12 }}
                            onChange={(dates) => setDateRange(dates)}
                            suffixIcon={<CalendarOutlined style={{ color: '#4c2fbc' }} />}
                        />
                    </Col>
                    <Col xs={24} md={12}>
                        <div style={{ display: 'flex', gap: 15, flexDirection: isMobile ? 'column' : 'row' }}>
                            <Button
                                type="primary"
                                icon={<FileSearchOutlined />}
                                onClick={fetchReport}
                                loading={loading}
                                style={{ height: 45, borderRadius: 12, flex: 1 }}
                            >
                                Run Analysis
                            </Button>

                            <Space size="small" style={{ width: isMobile ? '100%' : 'auto', justifyContent: isMobile ? 'space-between' : 'flex-start' }}>
                                <Button
                                    icon={<FilePdfOutlined />}
                                    disabled={data.length === 0}
                                    style={{ height: 45, borderRadius: 12, color: '#f54394', flex: 1 }}
                                >
                                    PDF
                                </Button>
                                <Button
                                    icon={<FileExcelOutlined />}
                                    disabled={data.length === 0}
                                    style={{ height: 45, borderRadius: 12, color: '#44d271', flex: 1 }}
                                >
                                    CSV
                                </Button>
                            </Space>
                        </div>
                    </Col>
                </Row>
            </Card>

            <Card
                variant="borderless"
                style={{ borderRadius: 24 }}
                title={<div style={{ display: 'flex', alignItems: 'center', gap: 10 }}><Text strong>Generated Data</Text> {data.length > 0 && <Tag color="blue">{data.length} Records</Tag>}</div>}
                styles={{ body: { padding: isMobile ? 0 : 24 } }}
            >
                <Table
                    columns={columns}
                    dataSource={data}
                    rowKey="_id"
                    loading={loading}
                    scroll={{ x: 1000 }}
                    pagination={{ pageSize: 15, placement: 'bottomCenter', style: { marginTop: 20 } }}
                    style={{ borderRadius: 16, overflow: 'hidden' }}
                    size={isMobile ? "small" : "middle"}
                />
            </Card>
        </div>
    );
};

export default StudentReport;
