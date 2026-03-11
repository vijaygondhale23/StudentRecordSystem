import { useState } from 'react';
import { Layout, Menu, Input, Avatar, Space, Badge, Dropdown, Typography, Button, Drawer, Grid, Switch } from 'antd';
import {
    DashboardOutlined,
    BookOutlined,
    TeamOutlined,
    UserOutlined,
    BellOutlined,
    SearchOutlined,
    LogoutOutlined,
    MessageOutlined,
    SettingOutlined,
    MenuUnfoldOutlined,
    MenuFoldOutlined,
    SolutionOutlined,
    SunOutlined,
    MoonOutlined,
} from '@ant-design/icons';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../store/authSlice';
import { useTheme } from '../../context/ThemeContext';

const { Header, Sider, Content } = Layout;
const { Text, Title } = Typography;

const AppShell = () => {
    const screens = Grid.useBreakpoint();
    const [collapsed, setCollapsed] = useState(false);
    const [drawerVisible, setDrawerVisible] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.auth);
    const { isDark, toggleTheme } = useTheme();

    const isMobile = !screens.lg;

    const handleLogout = () => {
        dispatch(logout());
        navigate('/login');
    };

    const menuItems = [
        { key: '/', icon: <DashboardOutlined />, label: 'Dashboard' },
        { key: '/courses', icon: <BookOutlined />, label: 'Courses' },
        { key: '/subjects', icon: <SettingOutlined />, label: 'Subjects' },
        {
            key: 'students',
            icon: <TeamOutlined />,
            label: 'Students',
            children: [
                { key: '/students/register', label: 'Register' },
                { key: '/students/view', label: 'View All' },
                { key: '/students/search', label: 'Search' },
                { key: '/students/report', label: 'Report' },
            ],
        },
        {
            key: 'admin',
            icon: <UserOutlined />,
            label: 'Admin',
            children: [
                { key: '/admin/profile', label: 'Profile' },
                { key: '/admin/change-password', label: 'Change Password' },
            ],
        },
    ];

    const userMenuItems = [
        { key: 'profile', label: 'Profile', icon: <UserOutlined />, onClick: () => navigate('/admin/profile') },
        { key: 'logout', label: 'Logout', icon: <LogoutOutlined />, onClick: handleLogout, danger: true },
    ];

    const getTitle = () => {
        const path = location.pathname;
        if (path === '/') return 'Dashboard Overview';
        if (path.includes('/courses')) return 'Academic Programs';
        if (path.includes('/subjects')) return 'Curriculum Tracks';
        if (path.includes('/students/register')) return 'Student Onboarding';
        if (path.includes('/students/view')) return 'Enrollment Directory';
        if (path.includes('/students/search')) return 'Record Explorer';
        if (path.includes('/students/report')) return 'Data Analytics';
        if (path.includes('/admin/profile')) return 'Account Prefs';
        if (path.includes('/admin/change-password')) return 'Security Vault';
        return 'SRS Admin';
    };

    const sidebarContent = (
        <div className="srs-sidebar" style={{ display: 'flex', flexDirection: 'column', height: '100%', borderRadius: 0, overflow: 'hidden' }}>
            <div className="logo-container">
                <div className="logo-icon">
                    <SolutionOutlined style={{ fontSize: '24px' }} />
                </div>
                {(!collapsed || isMobile) && <span className="logo-text">SRS Admin</span>}
            </div>
            <div style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden' }}>
                <Menu
                    theme="dark"
                    mode="inline"
                    inlineCollapsed={!isMobile && collapsed}
                    selectedKeys={[location.pathname]}
                    items={menuItems}
                    onClick={({ key }) => {
                        navigate(key);
                        if (isMobile) setDrawerVisible(false);
                    }}
                    style={{ border: 'none' }}
                />
            </div>
        </div>
    );

    return (
        <Layout style={{ minHeight: '100vh', fontFamily: 'Outfit, sans-serif' }}>
            {!isMobile && (
                <Sider
                    trigger={null}
                    collapsible
                    collapsed={collapsed}
                    width={280}
                    className="srs-sidebar"
                    style={{
                        position: 'fixed',
                        left: 0,
                        top: 0,
                        bottom: 0,
                        zIndex: 1001,
                        overflowY: 'auto'
                    }}
                >
                    {sidebarContent}
                </Sider>
            )}

            <Drawer
                placement="left"
                onClose={() => setDrawerVisible(false)}
                open={drawerVisible}
                styles={{ body: { padding: 0, background: '#3D2BA8' } }}
                size="default"
                closable={false}
            >
                {sidebarContent}
            </Drawer>

            <Layout style={{
                marginLeft: isMobile ? 0 : (collapsed ? 80 : 280),
                transition: 'all 0.3s',
                background: isDark ? '#141420' : '#f3f4f8',
                minWidth: 0
            }}>
                <Header className={`srs-header ${isDark ? 'dark-header' : ''}`}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: isMobile ? 8 : 24, flex: 1, minWidth: 0 }}>
                        <Button
                            type="text"
                            icon={isMobile ? <MenuFoldOutlined /> : (collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />)}
                            onClick={() => isMobile ? setDrawerVisible(true) : setCollapsed(!collapsed)}
                            style={{
                                fontSize: '20px',
                                width: 45,
                                height: 45,
                                background: isDark ? '#1e1e2d' : '#fff',
                                borderRadius: '12px',
                                boxShadow: isDark ? '0 4px 10px rgba(0,0,0,0.2)' : '0 4px 10px rgba(0,0,0,0.03)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: isDark ? '#e0e0e0' : undefined
                            }}
                        />
                        <Title level={isMobile ? 5 : 4} style={{ margin: 0 }}>{getTitle()}</Title>
                        {!isMobile && (
                            <Input
                                prefix={<SearchOutlined style={{ color: '#bfbfbf' }} />}
                                placeholder="Search here..."
                                className="search-input"
                                onPressEnter={(e) => {
                                    const val = e.target.value.toLowerCase();
                                    if (val.includes('course')) navigate('/courses');
                                    else if (val.includes('subject')) navigate('/subjects');
                                    else if (val.includes('register') || val.includes('new student') || val.includes('admission')) navigate('/students/register');
                                    else if (val.includes('search') || val.includes('find student')) navigate('/students/search');
                                    else if (val.includes('student') || val.includes('view') || val.includes('report')) navigate('/students/view');
                                    else if (val.includes('profile') || val.includes('admin')) navigate('/admin/profile');
                                    else if (val.includes('password') || val.includes('security')) navigate('/admin/change-password');
                                    else if (val.includes('dash') || val.includes('home')) navigate('/');
                                    else message.info(`No quick link found for "${e.target.value}"`);
                                    e.target.value = ''; // clear after search
                                }}
                            />
                        )}
                    </div>

                    <Space size={isMobile ? "small" : "large"}>
                        <Switch
                            checked={isDark}
                            onChange={toggleTheme}
                            checkedChildren={<MoonOutlined />}
                            unCheckedChildren={<SunOutlined />}
                            style={{
                                background: isDark ? '#4c2fbc' : '#ffa800',
                                minWidth: 50
                            }}
                        />
                        <Badge count={18} dot color="#f54394">
                            <Button type="text" onClick={() => message.info('Chat functionality is coming soon!')} icon={<MessageOutlined style={{ fontSize: isMobile ? 18 : 20, color: isDark ? '#e0e0e0' : undefined }} />} style={{ height: 45, width: 45, background: isDark ? '#1e1e2d' : '#fff', borderRadius: 12 }} />
                        </Badge>
                        <Badge count={52} color="#4c2fbc">
                            <Button type="text" onClick={() => message.info('Notifications functionality is coming soon!')} icon={<BellOutlined style={{ fontSize: isMobile ? 18 : 20, color: isDark ? '#e0e0e0' : undefined }} />} style={{ height: 45, width: 45, background: isDark ? '#1e1e2d' : '#fff', borderRadius: 12 }} />
                        </Badge>
                        <Dropdown menu={{ items: userMenuItems }} placement="bottomRight" arrow>
                            <div style={{ display: 'flex', alignItems: 'center', gap: isMobile ? 8 : 12, cursor: 'pointer', background: isDark ? '#1e1e2d' : '#fff', padding: '5px 15px 5px 5px', borderRadius: 12, boxShadow: isDark ? '0 4px 10px rgba(0,0,0,0.2)' : '0 4px 10px rgba(0,0,0,0.03)' }}>
                                <Avatar src={user?.profilePhoto} icon={<UserOutlined />} size={35} style={{ background: '#4c2fbc' }} />
                                {!isMobile && (
                                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                                        <Text strong style={{ fontSize: '13px', lineHeight: '1.2', color: isDark ? '#e0e0e0' : undefined }}>{user?.name || 'Administrator'}</Text>
                                        <Text type="secondary" style={{ fontSize: '11px' }}>{user?.designation || 'Master Admin'}</Text>
                                    </div>
                                )}
                            </div>
                        </Dropdown>
                    </Space>
                </Header>

                <Content className="content-wrapper">
                    <Outlet />
                </Content>
            </Layout>
        </Layout>
    );
};

export default AppShell;
