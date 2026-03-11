import { useState, useEffect } from 'react';
import { Row, Col, Card, Table, Typography, App, Spin, Avatar, Progress, Space, Divider, Button, Badge, Grid, Dropdown } from 'antd';
import {
    BookOutlined,
    ReadOutlined,
    TeamOutlined,
    UserOutlined,
    UserAddOutlined,
    CalendarOutlined,
    MoreOutlined,
    ArrowRightOutlined,
    DeleteOutlined
} from '@ant-design/icons';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import studentService from '../../services/studentService';

const { Title, Text } = Typography;
const { useBreakpoint } = Grid;

const Dashboard = () => {
    const screens = useBreakpoint();
    const navigate = useNavigate();
    const { message, modal } = App.useApp();
    const { user } = useSelector((state) => state.auth);
    const isMobile = !screens.lg;
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState(null);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await studentService.getStats();
                if (res.success) {
                    setStats(res.data);
                }
            } catch (err) {
                message.error('Failed to load dashboard statistics');
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    const fetchStatsData = async () => {
        try {
            const res = await studentService.getStats();
            if (res.success) {
                setStats(res.data);
            }
        } catch (err) {
            console.error(err);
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
                    message.success('Record updating successfully');
                    fetchStatsData();
                } catch (err) {
                    message.error('Failed to update record');
                }
            }
        });
    };

    const chartData = [
        { name: 'Week 01', enrollment: 30, subjects: 20 },
        { name: 'Week 02', enrollment: 45, subjects: 32 },
        { name: 'Week 03', enrollment: 38, subjects: 45 },
        { name: 'Week 04', enrollment: 52, subjects: 48 },
        { name: 'Week 05', enrollment: 65, subjects: 50 },
        { name: 'Week 06', enrollment: 60, subjects: 55 },
        { name: 'Week 07', enrollment: 75, subjects: 62 },
        { name: 'Week 08', enrollment: 80, subjects: 70 },
    ];

    const recentAcivities = [
        { title: 'New course "Data Science" added', time: '12h ago', type: 'info' },
        { title: 'Student Rahul Sharma registered', time: '1d ago', type: 'success' },
        { title: 'Exam schedule released for Sem 3', time: '2d ago', type: 'warning' },
    ];

    if (loading) return <div style={{ textAlign: 'center', padding: '100px' }}><Spin size="large" /></div>;

    return (
        <div className="fade-in">
            <Row gutter={[24, 24]} style={{ marginBottom: 24 }}>
                <Col xs={24} sm={12} lg={6}>
                    <Card variant="borderless" styles={{ body: { padding: '24px', background: '#4c2fbc' } }} className="stat-card-srs">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Avatar style={{ background: 'rgba(255,255,255,0.2)', border: 'none' }} size={50} icon={<BookOutlined style={{ color: '#fff' }} />} />
                            <div style={{ textAlign: 'right' }}>
                                <Title level={2} style={{ margin: 0, color: '#fff' }}>{stats?.totalCourses || 0}</Title>
                                <Text style={{ color: 'rgba(255,255,255,0.7)' }}>Total Courses</Text>
                            </div>
                        </div>
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card variant="borderless" styles={{ body: { padding: '24px', background: '#26d0ce' } }} className="stat-card-srs">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Avatar style={{ background: 'rgba(255,255,255,0.2)', border: 'none' }} size={50} icon={<ReadOutlined style={{ color: '#fff' }} />} />
                            <div style={{ textAlign: 'right' }}>
                                <Title level={2} style={{ margin: 0, color: '#fff' }}>{stats?.totalSubjects || 0}</Title>
                                <Text style={{ color: 'rgba(255,255,255,0.7)' }}>Active Subjects</Text>
                            </div>
                        </div>
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card variant="borderless" styles={{ body: { padding: '24px', background: '#44d271' } }} className="stat-card-srs">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Avatar style={{ background: 'rgba(255,255,255,0.2)', border: 'none' }} size={50} icon={<TeamOutlined style={{ color: '#fff' }} />} />
                            <div style={{ textAlign: 'right' }}>
                                <Title level={2} style={{ margin: 0, color: '#fff' }}>{stats?.totalStudents || 0}</Title>
                                <Text style={{ color: 'rgba(255,255,255,0.7)' }}>Total Students</Text>
                            </div>
                        </div>
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card variant="borderless" styles={{ body: { padding: '24px', background: '#f54394' } }} className="stat-card-srs">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Avatar style={{ background: 'rgba(255,255,255,0.2)', border: 'none' }} size={50} icon={<UserAddOutlined style={{ color: '#fff' }} />} />
                            <div style={{ textAlign: 'right' }}>
                                <Title level={2} style={{ margin: 0, color: '#fff' }}>{stats?.newRegistrationsThisMonth || 0}</Title>
                                <Text style={{ color: 'rgba(255,255,255,0.7)' }}>New Admission</Text>
                            </div>
                        </div>
                    </Card>
                </Col>
            </Row>

            <Row gutter={[24, 24]}>
                <Col xs={24} lg={17}>
                    <Card title={<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><span>Student Enrollment Stats</span> <Button type="text" icon={<MoreOutlined />} /></div>} variant="borderless">
                        <div style={{ width: '100%', height: 350, marginTop: 20 }}>
                            <ResponsiveContainer width="99%" height="100%">
                                <AreaChart data={chartData}>
                                    <defs>
                                        <linearGradient id="colorEnroll" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#4c2fbc" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#4c2fbc" stopOpacity={0} />
                                        </linearGradient>
                                        <linearGradient id="colorSub" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#44d271" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#44d271" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                                    <Tooltip
                                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
                                    />
                                    <Area type="monotone" dataKey="enrollment" stroke="#4c2fbc" strokeWidth={3} fillOpacity={1} fill="url(#colorEnroll)" />
                                    <Area type="monotone" dataKey="subjects" stroke="#44d271" strokeWidth={3} fillOpacity={1} fill="url(#colorSub)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </Card>

                    <Card title="Recent Admission" variant="borderless" style={{ marginTop: 24 }} extra={<Button type="link" onClick={() => navigate('/students/view')}>View All <ArrowRightOutlined /></Button>}>
                        <Table
                            dataSource={stats?.recentRegistrations || []}
                            pagination={false}
                            rowKey="_id"
                            size="middle"
                            scroll={{ x: 600 }}
                            columns={[
                                {
                                    title: 'Student Name',
                                    key: 'name',
                                    render: (_, rec) => (
                                        <Space>
                                            <Avatar size="small" icon={<UserOutlined />} style={{ background: '#f3f4f8', color: '#64748b' }} />
                                            <Text strong>{rec.firstName} {rec.lastName}</Text>
                                        </Space>
                                    )
                                },
                                { title: 'Course', dataIndex: ['courseId', 'courseName'], key: 'course' },
                                { title: 'Admission Date', dataIndex: 'admissionDate', key: 'date', render: (d) => new Date(d).toLocaleDateString() },
                                {
                                    title: 'Actions',
                                    key: 'action',
                                    render: (_, rec) => (
                                        <Dropdown
                                            menu={{
                                                items: [
                                                    { key: 'view', label: 'View Profile', icon: <TeamOutlined />, onClick: () => navigate(`/students/search?roll=${rec.rollNumber}`) },
                                                    { key: 'delete', label: 'Delete Record', icon: <DeleteOutlined />, danger: true, onClick: () => handleDelete(rec._id) }
                                                ]
                                            }}
                                            trigger={['click']}
                                        >
                                            <Button type="text" icon={<MoreOutlined />} />
                                        </Dropdown>
                                    )
                                }
                            ]}
                        />
                    </Card>
                </Col>

                <Col xs={24} lg={7}>
                    <Card className="profile-card-srs" style={{ textAlign: 'center', padding: '20px 0' }}>
                        <Avatar size={100} icon={<UserOutlined />} src={user?.profilePhoto} style={{ border: '4px solid #f3f4f8' }} />
                        <div style={{ marginTop: 20 }}>
                            <Title level={4} style={{ marginBottom: 5 }}>{user?.name || 'Administrator'}</Title>
                            <Text type="secondary">{user?.designation || 'System Control'}</Text>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: 30 }}>
                            <div>
                                <Progress type="circle" percent={66} size={50} strokeColor="#ffa800" />
                                <div style={{ marginTop: 5, fontSize: '11px', fontWeight: 600 }}>COURSES</div>
                            </div>
                            <div>
                                <Progress type="circle" percent={31} size={50} strokeColor="#44d271" />
                                <div style={{ marginTop: 5, fontSize: '11px', fontWeight: 600 }}>STUDENTS</div>
                            </div>
                            <div>
                                <Progress type="circle" percent={12} size={50} strokeColor="#4e81ff" />
                                <div style={{ marginTop: 5, fontSize: '11px', fontWeight: 600 }}>SUBJECTS</div>
                            </div>
                        </div>

                        <Divider />

                        <div style={{ textAlign: 'left', padding: '0 24px' }}>
                            <Title level={5} style={{ marginBottom: 15 }}>Quick Insights</Title>
                            {recentAcivities.map((act, i) => (
                                <div key={i} style={{ display: 'flex', gap: 15, marginBottom: 15 }}>
                                    <Badge status={act.type} style={{ marginTop: 8 }} />
                                    <div>
                                        <Text style={{ fontSize: '13px', display: 'block' }}>{act.title}</Text>
                                        <Text type="secondary" style={{ fontSize: '11px' }}>{act.time}</Text>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default Dashboard;
