import { useState, useEffect } from 'react';
import { Steps, Form, Input, Button, Card, Select, DatePicker, Row, Col, Typography, App, Avatar, Divider, Grid } from 'antd';
import {
    UserOutlined,
    BookOutlined,
    ContactsOutlined,
    CheckCircleOutlined,
    ArrowRightOutlined,
    ArrowLeftOutlined
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import courseService from '../../../services/courseService';
import subjectService from '../../../services/subjectService';
import studentService from '../../../services/studentService';

const { Title, Text } = Typography;
const { Option } = Select;

const RegisterStudent = () => {
    const screens = Grid.useBreakpoint();
    const isMobile = !screens.lg;
    const { message } = App.useApp();
    const [current, setCurrent] = useState(0);
    const [form] = Form.useForm();
    const [courses, setCourses] = useState([]);
    const [availableSubjects, setAvailableSubjects] = useState([]);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchCourses = async () => {
            try {
                const res = await courseService.getAllCourses();
                if (res.success) setCourses(res.data || []);
            } catch (err) {
                console.error('Course fetch error');
            }
        };
        fetchCourses();
    }, []);

    const handleCourseChange = async (courseId) => {
        try {
            const res = await subjectService.getSubjectsByCourse(courseId);
            if (res.success) setAvailableSubjects(res.data || []);
            form.setFieldsValue({ subjects: [] });
        } catch (err) {
            message.error('Failed to load course subjects');
        }
    };

    const next = async () => {
        try {
            const fields = current === 0
                ? ['firstName', 'lastName', 'email', 'phone', 'dateOfBirth', 'gender']
                : current === 1
                    ? ['courseId', 'academicYear', 'admissionDate', 'subjects']
                    : ['guardianName', 'guardianPhone'];

            await form.validateFields(fields);
            setCurrent(current + 1);
        } catch (err) {
            // Focus error
        }
    };

    const prev = () => setCurrent(current - 1);

    const onFinish = async () => {
        setLoading(true);
        try {
            // Validate the current step's fields first
            await form.validateFields(['guardianName', 'guardianPhone']);

            // Get ALL field values across all steps (not just current step)
            const values = form.getFieldsValue(true);

            const formattedValues = {
                ...values,
                dateOfBirth: values.dateOfBirth?.format('YYYY-MM-DD'),
                admissionDate: values.admissionDate?.format('YYYY-MM-DD'),
            };

            const res = await studentService.createStudent(formattedValues);
            if (res.success) {
                message.success({
                    content: `Student ${res.data.rollNumber} Registered Successfully!`,
                    duration: 5
                });
                navigate('/students/view');
            }
        } catch (err) {
            if (err?.errorFields) {
                // Form validation error — don't show API error
                return;
            }
            message.error(err.response?.data?.error || 'Registration failed');
        } finally {
            setLoading(false);
        }
    };

    const steps = [
        {
            title: 'Profile',
            icon: <UserOutlined />,
            content: (
                <Row gutter={[24, 0]}>
                    <Col xs={24} md={12}>
                        <Form.Item name="firstName" label={<Text strong>First Name</Text>} rules={[{ required: true }]}>
                            <Input placeholder="e.g. Rahul" className="srs-input" style={{ height: 45, borderRadius: 12 }} />
                        </Form.Item>
                    </Col>
                    <Col xs={24} md={12}>
                        <Form.Item name="lastName" label={<Text strong>Last Name</Text>} rules={[{ required: true }]}>
                            <Input placeholder="e.g. Sharma" style={{ height: 45, borderRadius: 12 }} />
                        </Form.Item>
                    </Col>
                    <Col xs={24} md={12}>
                        <Form.Item name="email" label={<Text strong>Official Email</Text>} rules={[{ required: true, type: 'email' }]}>
                            <Input placeholder="rahul@example.com" style={{ height: 45, borderRadius: 12 }} />
                        </Form.Item>
                    </Col>
                    <Col xs={24} md={12}>
                        <Form.Item name="phone" label={<Text strong>Contact Number</Text>} rules={[{ required: true, pattern: /^\d{10}$/, message: 'Valid 10 digits required' }]}>
                            <Input placeholder="9876XXXXXX" maxLength={10} style={{ height: 45, borderRadius: 12 }} />
                        </Form.Item>
                    </Col>
                    <Col xs={24} md={12}>
                        <Form.Item name="dateOfBirth" label={<Text strong>Date of Birth</Text>} rules={[{ required: true }]}>
                            <DatePicker style={{ width: '100%', height: 45, borderRadius: 12 }} />
                        </Form.Item>
                    </Col>
                    <Col xs={24} md={12}>
                        <Form.Item name="gender" label={<Text strong>Gender</Text>} rules={[{ required: true }]}>
                            <Select placeholder="Select" style={{ height: 45 }}>
                                <Option value="Male">Male</Option>
                                <Option value="Female">Female</Option>
                                <Option value="Other">Other</Option>
                            </Select>
                        </Form.Item>
                    </Col>
                </Row>
            ),
        },
        {
            title: 'Academic',
            icon: <BookOutlined />,
            content: (
                <Row gutter={[24, 0]}>
                    <Col xs={24} md={12}>
                        <Form.Item name="courseId" label={<Text strong>Enrolling Course</Text>} rules={[{ required: true }]}>
                            <Select placeholder="Select Course" onChange={handleCourseChange} style={{ height: 45 }}>
                                {courses.map(c => <Option key={c._id} value={c._id}>{c.courseName}</Option>)}
                            </Select>
                        </Form.Item>
                    </Col>
                    <Col xs={24} md={12}>
                        <Form.Item name="academicYear" label={<Text strong>Session / Year</Text>} rules={[{ required: true }]}>
                            <Select placeholder="Select Year" style={{ height: 45 }}>
                                <Option value="2025-2026">2025-2026</Option>
                                <Option value="2026-2027">2026-2027</Option>
                            </Select>
                        </Form.Item>
                    </Col>
                    <Col xs={24} md={12}>
                        <Form.Item name="admissionDate" label={<Text strong>Admission Date</Text>} rules={[{ required: true }]}>
                            <DatePicker style={{ width: '100%', height: 45, borderRadius: 12 }} />
                        </Form.Item>
                    </Col>
                    <Col span={24}>
                        <Form.Item name="subjects" label={<Text strong>Preferred Subjects (Electives)</Text>}>
                            <Select mode="multiple" placeholder="Search and add subjects" style={{ width: '100%' }} disabled={!availableSubjects.length}>
                                {availableSubjects.map(s => <Option key={s._id} value={s._id}>{s.subjectName} ({s.subjectCode})</Option>)}
                            </Select>
                        </Form.Item>
                    </Col>
                </Row>
            ),
        },
        {
            title: 'Emergency',
            icon: <ContactsOutlined />,
            content: (
                <Row gutter={[24, 0]}>
                    <Col span={24}>
                        <Form.Item name="guardianName" label={<Text strong>Guardian Full Name</Text>} rules={[{ required: true }]}>
                            <Input placeholder="Father's or Mother's name" style={{ height: 45, borderRadius: 12 }} />
                        </Form.Item>
                    </Col>
                    <Col xs={24} md={12}>
                        <Form.Item name="guardianPhone" label={<Text strong>Guardian Contact</Text>} rules={[{ required: true, pattern: /^\d{10}$/, message: 'Valid 10 digits required' }]}>
                            <Input placeholder="Primary contact" maxLength={10} style={{ height: 45, borderRadius: 12 }} />
                        </Form.Item>
                    </Col>
                    <Col xs={24} md={12}>
                        <Form.Item name="status" label={<Text strong>Initial Status</Text>} initialValue="Active">
                            <Select style={{ height: 45 }}>
                                <Option value="Active">Active</Option>
                                <Option value="Inactive">Inactive</Option>
                            </Select>
                        </Form.Item>
                    </Col>
                </Row>
            ),
        },
    ];

    return (
        <div className="fade-in" style={{ maxWidth: 900, margin: '0 auto' }}>
            <div style={{ marginBottom: 32 }}>
                <Title level={isMobile ? 4 : 3}>New Enrollment</Title>
                <Text type="secondary">Follow the steps below to register a new student record in the system.</Text>
            </div>

            <Card variant="borderless" style={{ borderRadius: 24 }}>
                {/* Horizontal Steps Bar */}
                <div style={{ padding: isMobile ? '0 0 20px' : '10px 20px 30px' }}>
                    <Steps
                        current={current}
                        size={isMobile ? "small" : "default"}
                        items={steps.map(item => ({
                            title: item.title,
                            icon: item.icon,
                        }))}
                    />
                </div>

                <Divider style={{ margin: '0 0 24px' }} />

                {/* Form Content */}
                <Form form={form} layout="vertical">
                    <div className="steps-content" style={{ minHeight: isMobile ? 280 : 350, padding: isMobile ? '0' : '0 20px' }}>
                        <Title level={4} style={{ marginBottom: 24 }}>{steps[current].title} Information</Title>
                        {steps[current].content}
                    </div>

                    <Divider />

                    <div className="steps-action" style={{ display: 'flex', justifyContent: 'space-between', padding: isMobile ? '0 0 10px 0' : '0 20px 20px' }}>
                        {current > 0 ? (
                            <Button
                                size="large"
                                onClick={prev}
                                icon={<ArrowLeftOutlined />}
                                style={{ borderRadius: 12 }}
                            >
                                Back
                            </Button>
                        ) : <div />}

                        <div>
                            {current < steps.length - 1 && (
                                <Button
                                    type="primary"
                                    size="large"
                                    onClick={next}
                                    style={{ borderRadius: 12, width: isMobile ? 120 : 150 }}
                                >
                                    Next <ArrowRightOutlined />
                                </Button>
                            )}
                            {current === steps.length - 1 && (
                                <Button
                                    type="primary"
                                    size="large"
                                    onClick={onFinish}
                                    loading={loading}
                                    icon={<CheckCircleOutlined />}
                                    style={{ borderRadius: 12, width: isMobile ? 160 : 180, background: '#44d271', borderColor: '#44d271' }}
                                >
                                    Finish Registry
                                </Button>
                            )}
                        </div>
                    </div>
                </Form>
            </Card>
        </div>
    );
};

export default RegisterStudent;
