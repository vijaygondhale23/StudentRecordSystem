import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import { App as AntdApp, ConfigProvider, theme } from 'antd';
import { store } from './store';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import ProtectedRoute from './components/common/ProtectedRoute';
import AppShell from './components/layout/AppShell';

// Pages
import Login from './pages/Login/Login';
import Dashboard from './pages/Dashboard/Dashboard';
import Courses from './pages/Courses/Courses';
import Subjects from './pages/Subjects/Subjects';
import RegisterStudent from './pages/Students/Register/RegisterStudent';
import ViewStudents from './pages/Students/ViewStudents/ViewStudents';
import SearchStudents from './pages/Students/Search/SearchStudents';
import StudentReport from './pages/Students/Report/StudentReport';
import AdminProfile from './pages/Admin/Profile/AdminProfile';
import ChangePassword from './pages/Admin/ChangePassword/ChangePassword';

const ThemedApp = () => {
  const { isDark } = useTheme();

  return (
    <ConfigProvider
      theme={{
        algorithm: isDark ? theme.darkAlgorithm : theme.defaultAlgorithm,
        token: {
          colorPrimary: '#4c2fbc',
          borderRadius: 12,
          fontFamily: 'Outfit, sans-serif',
          ...(isDark && {
            colorBgContainer: '#1e1e2d',
            colorBgElevated: '#252536',
            colorBgLayout: '#141420',
            colorBorder: '#2d2d44',
            colorText: '#e0e0e0',
            colorTextSecondary: '#a0a0b8',
          }),
        },
      }}
    >
      <AntdApp>
        <Router>
          <Routes>
            <Route path="/login" element={<Login />} />

            <Route element={<ProtectedRoute />}>
              <Route element={<AppShell />}>
                <Route path="/" element={<Dashboard />} />
                <Route path="/courses" element={<Courses />} />
                <Route path="/subjects" element={<Subjects />} />
                <Route path="/students/register" element={<RegisterStudent />} />
                <Route path="/students/view" element={<ViewStudents />} />
                <Route path="/students/search" element={<SearchStudents />} />
                <Route path="/students/report" element={<StudentReport />} />
                <Route path="/admin/profile" element={<AdminProfile />} />
                <Route path="/admin/change-password" element={<ChangePassword />} />
              </Route>
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      </AntdApp>
    </ConfigProvider>
  );
};

const App = () => {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <ThemedApp />
      </ThemeProvider>
    </Provider>
  );
};

export default App;
