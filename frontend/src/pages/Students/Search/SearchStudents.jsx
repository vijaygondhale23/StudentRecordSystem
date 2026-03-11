import { useState, useEffect } from 'react';
import { Card, Input, Row, Col, Typography, Empty, Spin, Avatar, Descriptions, Tag, Divider, App, Button, Space, Badge, Grid } from 'antd';
import {
    SearchOutlined,
    UserOutlined,
    PhoneOutlined,
    IdcardOutlined,
    MailOutlined,
    EnvironmentOutlined,
    CalendarOutlined,
    TeamOutlined,
    ArrowLeftOutlined,
    BookOutlined
} from '@ant-design/icons';
import { useSearchParams, useNavigate } from 'react-router-dom';
import studentService from '../../../services/studentService';

const { Title, Text } = Typography;
const { Search } = Input;

const SearchStudents = () => {
    const screens = Grid.useBreakpoint();
    const { message } = App.useApp();
    const isMobile = !screens.lg;
    const [loading, setLoading] = useState(false);
    const [student, setStudent] = useState(null);
    const [searched, setSearched] = useState(false);
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const onSearch = async (value) => {
        if (!value) return;
        setLoading(true);
        setSearched(true);
        try {
            const res = await studentService.getStudents({ search: value, limit: 1 });
            if (res.success && res.students.length > 0) {
                const fullProfile = await studentService.getStudent(res.students[0]._id);
                setStudent(fullProfile.data);
            } else {
                setStudent(null);
            }
        } catch (err) {
            message.error('Search failed');
            setStudent(null);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const roll = searchParams.get('roll');
        if (roll) {
            onSearch(roll);
        }
    }, [searchParams]);

    return (
        <div className="fade-in" style={{ maxWidth: 1000, margin: '0 auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 15, marginBottom: 30 }}>
                <Button
                    icon={<ArrowLeftOutlined />}
                    onClick={() => navigate(-1)}
                    style={{ borderRadius: 12, height: 45, width: 45, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                />
                <div>
                    <Title level={isMobile ? 4 : 3} style={{ margin: 0 }}>Student Explorer</Title>
                    <Text type="secondary">Quickly locate and view detailed institutional records.</Text>
                </div>
            </div>

            <Card variant="borderless" style={{ marginBottom: 30, borderRadius: 24, boxShadow: '0 10px 30px rgba(0,0,0,0.03)' }}>
                <div style={{ padding: isMobile ? '10px 0' : '20px 10px' }}>
                    <Search
                        placeholder="ID or Name"
                        allowClear
                        enterButton={<div style={{ padding: isMobile ? '0 10px' : '0 20px' }}>Find</div>}
                        size="large"
                        onSearch={onSearch}
                        prefix={<SearchOutlined style={{ color: '#4c2fbc' }} />}
                        style={{ maxWidth: 700, margin: '0 auto', display: 'block' }}
                        className="srs-search"
                    />
                </div>
            </Card>

            {loading ? (
                <div style={{ textAlign: 'center', padding: '100px' }}><Spin size="large" tip="Accessing Central Database..." /></div>
            ) : student ? (
                <div className="fade-in">
                    <Row gutter={[24, 24]}>
                        <Col xs={24} lg={8}>
                            <Card variant="borderless" style={{ borderRadius: 24, textAlign: 'center', height: '100%', position: 'relative' }}>
                                <Badge
                                    status={student.status === 'Active' ? 'success' : 'error'}
                                    style={{ position: 'absolute', top: 30, right: 30 }}
                                />
                                <Avatar
                                    size={isMobile ? 120 : 160}
                                    src={student.profilePhoto}
                                    icon={<UserOutlined />}
                                    style={{ border: '5px solid #f3f4f8', background: '#f3f4f8', color: '#4c2fbc' }}
                                />
                                <div style={{ marginTop: 24 }}>
                                    <Title level={3} style={{ marginBottom: 5 }}>{student.firstName} {student.lastName}</Title>
                                    <Text strong style={{ color: '#4c2fbc', fontSize: 16 }}>{student.rollNumber}</Text>
                                    <div style={{ marginTop: 15 }}>
                                        <Tag color={student.status === 'Active' ? 'green' : 'volcano'} style={{ borderRadius: 8, padding: '2px 12px' }}>
                                            {student.status.toUpperCase()}
                                        </Tag>
                                    </div>
                                </div>

                                <Divider />

                                <div style={{ textAlign: 'left', padding: '0 10px' }}>
                                    <Space direction="vertical" size="middle" style={{ width: '100%' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                            <div style={{ width: 35, height: 35, borderRadius: 10, background: 'rgba(76, 47, 188, 0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                <MailOutlined style={{ color: '#4c2fbc' }} />
                                            </div>
                                            <div style={{ overflow: 'hidden' }}>
                                                <Text type="secondary" style={{ fontSize: 11, display: 'block' }}>Email Address</Text>
                                                <Text strong style={{ wordBreak: 'break-all', fontSize: isMobile ? 13 : 14 }}>{student.email}</Text>
                                            </div>
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                            <div style={{ width: 35, height: 35, borderRadius: 10, background: 'rgba(76, 47, 188, 0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                <PhoneOutlined style={{ color: '#4c2fbc' }} />
                                            </div>
                                            <div>
                                                <Text type="secondary" style={{ fontSize: 11, display: 'block' }}>Contact Number</Text>
                                                <Text strong>{student.phone}</Text>
                                            </div>
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                            <div style={{ width: 35, height: 35, borderRadius: 10, background: 'rgba(76, 47, 188, 0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                <EnvironmentOutlined style={{ color: '#4c2fbc' }} />
                                            </div>
                                            <div>
                                                <Text type="secondary" style={{ fontSize: 11, display: 'block' }}>Location</Text>
                                                <Text strong>{student.address?.city}, {student.address?.state}</Text>
                                            </div>
                                        </div>
                                    </Space>
                                </div>
                            </Card>
                        </Col>

                        <Col xs={24} lg={16}>
                            <Card variant="borderless" title={<Space><IdcardOutlined style={{ color: '#4c2fbc' }} /> Academic Information</Space>} style={{ borderRadius: 24, marginBottom: 24 }}>
                                <Descriptions column={isMobile ? 1 : 2}>
                                    <Descriptions.Item label={<Text strong>Course</Text>}>{student.courseId?.courseName}</Descriptions.Item>
                                    <Descriptions.Item label={<Text strong>Duration</Text>}>{student.courseId?.duration}</Descriptions.Item>
                                    <Descriptions.Item label={<Text strong>Session</Text>}>{student.academicYear}</Descriptions.Item>
                                    <Descriptions.Item label={<Text strong>Admission</Text>}>{new Date(student.admissionDate).toLocaleDateString()}</Descriptions.Item>
                                </Descriptions>

                                <Divider dashed />

                                <Text strong style={{ display: 'block', marginBottom: 15 }}>Curriculum Track</Text>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                                    {student.subjects?.map(s => (
                                        <Card key={s._id} styles={{ body: { padding: '10px 15px' } }} style={{ borderRadius: 12, border: '1px solid #f0f0f0', background: '#fafafa', width: isMobile ? '100%' : 'auto' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                                <div style={{ width: 30, height: 30, borderRadius: 8, background: '#4c2fbc', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                    <BookOutlined style={{ color: '#fff', fontSize: 12 }} />
                                                </div>
                                                <div>
                                                    <Text strong style={{ fontSize: 13, display: 'block' }}>{s.subjectName}</Text>
                                                    <Text type="secondary" style={{ fontSize: 11 }}>{s.subjectCode} • {s.credits} Credits</Text>
                                                </div>
                                            </div>
                                        </Card>
                                    ))}
                                    {(!student.subjects || student.subjects.length === 0) && <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="No subjects enrolled" />}
                                </div>
                            </Card>

                            <Card variant="borderless" title={<Space><TeamOutlined style={{ color: '#4c2fbc' }} /> Personal Details</Space>} style={{ borderRadius: 24 }}>
                                <Descriptions column={isMobile ? 1 : 2}>
                                    <Descriptions.Item label={<Text strong>Birth Date</Text>}>{new Date(student.dateOfBirth).toLocaleDateString()}</Descriptions.Item>
                                    <Descriptions.Item label={<Text strong>Gender</Text>}>{student.gender}</Descriptions.Item>
                                    <Descriptions.Item label={<Text strong>Guardian</Text>}>{student.guardianName}</Descriptions.Item>
                                    <Descriptions.Item label={<Text strong>Emergency No.</Text>}>{student.guardianPhone}</Descriptions.Item>
                                    <Descriptions.Item label={<Text strong>Full Address</Text>} span={isMobile ? 1 : 2}>
                                        {student.address?.street}, {student.address?.city}, {student.address?.state} - {student.address?.pincode}
                                    </Descriptions.Item>
                                </Descriptions>
                            </Card>
                        </Col>
                    </Row>
                </div>
            ) : searched && (
                <Card variant="borderless" style={{ borderRadius: 24, textAlign: 'center', padding: '40px 0' }}>
                    <Empty
                        image={Empty.PRESENTED_IMAGE_DEFAULT}
                        description={
                            <span>
                                <Title level={4}>No Records Found</Title>
                                <Text type="secondary">We couldn't find any student matching your search criteria.</Text>
                            </span>
                        }
                    />
                </Card>
            )}
        </div>
    );
};

export default SearchStudents;
