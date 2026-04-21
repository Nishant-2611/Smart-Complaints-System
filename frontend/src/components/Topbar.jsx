import React, { useContext, useState, useEffect } from 'react';
import { Search, Bell, Settings } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const Topbar = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [showNotifications, setShowNotifications] = useState(false);
    const [notifications, setNotifications] = useState([]);

    useEffect(() => {
        const fetchNotifications = async () => {
            try {
                const endpoint = user?.role === 'admin' ? '/admin/complaints' : '/complaints';
                const response = await api.get(endpoint);
                
                let filteredNotifs = [];
                if (user?.role === 'admin') {
                    // Admin sees pending complaints as new activity
                    filteredNotifs = response.data.filter(c => c.status === 'Pending').slice(0, 5);
                } else {
                    // Student sees resolved/rejected complaints as updates
                    filteredNotifs = response.data.filter(c => c.status === 'Resolved' || c.status === 'Rejected').slice(0, 5);
                }
                setNotifications(filteredNotifs);
            } catch (error) {
                console.error("Failed to fetch notifications", error);
            }
        };
        if (user) fetchNotifications();
    }, [user]);

    const handleNotificationClick = (id) => {
        setShowNotifications(false);
        if (user?.role === 'admin') {
            navigate('/complaints');
        } else {
            navigate('/student');
        }
    };

    return (
        <div className="h-20 bg-white dark:bg-[#1e293b] border-b border-gray-100 dark:border-slate-800 flex items-center justify-between px-8 z-10 w-full transition-colors duration-300">
            {/* Search Bar */}
            <div className="flex-1 max-w-2xl relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Search className="h-4 w-4 text-gray-400" />
                </div>
                <input
                    type="text"
                    placeholder="Search cases, IDs, or users..."
                    className="w-full bg-[#f4f6fc] dark:bg-slate-900 text-sm text-gray-600 dark:text-slate-300 rounded-lg pl-10 pr-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-brand-primary/50 border-none transition-colors"
                />
            </div>

            {/* Right Side Icons & Profile */}
            <div className="flex items-center gap-6">
                <div className="flex items-center gap-4 text-gray-500 relative">
                    <button 
                        onClick={() => setShowNotifications(!showNotifications)}
                        className="relative hover:text-gray-700 transition-colors"
                    >
                        <Bell className="w-5 h-5" />
                        {notifications.length > 0 && <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border border-white"></span>}
                    </button>
                    
                    {/* Notifications Dropdown */}
                    {showNotifications && (
                        <div className="absolute top-10 right-8 w-80 bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-gray-100 dark:border-slate-700 overflow-hidden z-50 transition-colors">
                            <div className="p-4 border-b border-gray-50 dark:border-slate-700 flex justify-between items-center">
                                <h3 className="text-xs font-bold text-gray-900 dark:text-white uppercase tracking-widest">Recent Activity</h3>
                            </div>
                            <div className="max-h-64 overflow-y-auto">
                                {notifications.length === 0 ? (
                                    <div className="p-4 text-sm text-gray-500 text-center">No new notifications.</div>
                                ) : (
                                    notifications.map(notif => (
                                        <div 
                                            key={notif.id} 
                                            onClick={() => handleNotificationClick(notif.id)}
                                            className="p-4 border-b border-gray-50 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-700/50 cursor-pointer transition-colors"
                                        >
                                            <p className="text-xs font-bold text-gray-900 dark:text-white mb-1 line-clamp-1">
                                                {user?.role === 'admin' ? 'New Complaint Raised' : `Complaint ${notif.status}`}
                                            </p>
                                            <p className="text-[10px] text-gray-500 dark:text-slate-400 font-medium">{notif.title} • #{String(notif.id).padStart(4, '0')}</p>
                                        </div>
                                    ))
                                )}
                            </div>
                            <div 
                                className="p-3 bg-gray-50 dark:bg-slate-900/50 text-center text-[10px] font-bold text-brand-primary uppercase tracking-widest cursor-pointer hover:bg-gray-100 dark:hover:bg-slate-900 transition-colors" 
                                onClick={() => {
                                    setShowNotifications(false);
                                    navigate(user?.role === 'admin' ? '/complaints' : '/student');
                                }}
                            >
                                {user?.role === 'admin' ? 'View All Cases' : 'View My Dashboard'}
                            </div>
                        </div>
                    )}

                    <button onClick={() => navigate('/settings')} className="hover:text-gray-700 transition-colors">
                        <Settings className="w-5 h-5" />
                    </button>
                </div>
                
                <div className="flex items-center gap-3 border-l border-gray-200 dark:border-slate-800 pl-6">
                    <div className="text-right hidden md:block">
                        <p className="text-sm font-bold text-gray-900 dark:text-white">{user?.name || "Operative"}</p>
                        <p className="text-[10px] text-gray-500 dark:text-slate-400 font-medium capitalize">{user?.role || "System User"}</p>
                    </div>
                    <div className="w-10 h-10 rounded-lg overflow-hidden border border-brand-primary/20 flex items-center justify-center bg-brand-primary/10">
                        {user?.avatar ? (
                            <img src={user.avatar} alt="Profile" className="w-full h-full object-cover" />
                        ) : (
                            <img src={`https://ui-avatars.com/api/?name=${user?.name || 'User'}&background=0a1f5c&color=fff&bold=true`} alt="Avatar" className="w-full h-full object-cover" />
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Topbar;
