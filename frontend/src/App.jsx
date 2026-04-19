import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, AuthContext } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import Login from './pages/Login';
import Signup from './pages/Signup';
import StudentDashboard from './pages/StudentDashboard';
import AdminDashboard from './pages/AdminDashboard';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import Complaints from './pages/Complaints';
import Settings from './pages/Settings';
import Support from './pages/Support';

const ProtectedRoute = ({ children, allowedRole }) => {
    const { user, loading } = useContext(AuthContext);

    if (loading) return <div className="h-screen flex items-center justify-center">Loading...</div>;

    if (!user) {
        return <Navigate to="/login" />;
    }

    if (allowedRole && user.role !== allowedRole) {
        return <Navigate to={user.role === 'admin' ? "/admin" : "/student"} />;
    }

    return (
        <div className="flex h-screen bg-[#f4f6fc] dark:bg-[#0f172a] font-sans overflow-hidden transition-colors duration-300">
            <Sidebar />
            <div className="flex-1 flex flex-col overflow-hidden relative">
                <Topbar />
                <div className="flex-1 overflow-auto bg-[#f4f6fc] dark:bg-[#0f172a] transition-colors duration-300">
                    {children}
                </div>
            </div>
        </div>
    );
};

const HomeRedirect = () => {
    const { user, loading } = useContext(AuthContext);
    if (loading) return null;
    if (!user) return <Navigate to="/login" />;
    return <Navigate to={user.role === 'admin' ? "/admin" : "/student"} />;
};

const App = () => {
    return (
        <AuthProvider>
            <ThemeProvider>
                <Router>
                    <Routes>
                        <Route path="/login" element={<Login />} />
                        <Route path="/signup" element={<Signup />} />
                        <Route path="/student/*" element={
                            <ProtectedRoute allowedRole="student">
                                <StudentDashboard />
                            </ProtectedRoute>
                        } />
                        <Route path="/admin/*" element={
                            <ProtectedRoute allowedRole="admin">
                                <AdminDashboard />
                            </ProtectedRoute>
                        } />
                        <Route path="/complaints" element={
                            <ProtectedRoute>
                                <Complaints />
                            </ProtectedRoute>
                        } />
                        <Route path="/settings" element={
                            <ProtectedRoute>
                                <Settings />
                            </ProtectedRoute>
                        } />
                        <Route path="/support" element={
                            <ProtectedRoute>
                                <Support />
                            </ProtectedRoute>
                        } />
                        <Route path="/" element={<HomeRedirect />} />
                    </Routes>
                </Router>
            </ThemeProvider>
        </AuthProvider>
    );
};

export default App;
