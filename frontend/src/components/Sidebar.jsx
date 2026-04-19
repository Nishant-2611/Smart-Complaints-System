import React, { useContext } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LayoutDashboard, History, HelpCircle, Settings, LogOut, Plus, Landmark } from 'lucide-react';

const Sidebar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="w-[260px] bg-white dark:bg-[#1e293b] h-full shadow-[2px_0_10px_rgba(0,0,0,0.02)] flex flex-col z-20 border-r border-gray-100 dark:border-slate-800 transition-colors duration-300">
            {/* Logo Area */}
            <div className="h-20 px-6 flex items-center gap-3 border-b border-gray-50 dark:border-slate-800">
                <div className="w-8 h-8 bg-brand-primary rounded-lg flex items-center justify-center text-white shadow-sm">
                    <Landmark className="w-5 h-5" />
                </div>
                <div>
                    <h1 className="text-[15px] font-bold tracking-tight text-gray-900 dark:text-white leading-tight">Resolution CMS</h1>
                    <p className="text-[9px] uppercase tracking-wider text-gray-400 dark:text-slate-500 font-bold">Management Portal</p>
                </div>
            </div>
            
            {/* Main Navigation */}
            <div className="flex-1 px-4 py-6 overflow-y-auto">
                <nav className="space-y-1">
                    <NavLink 
                        to={user?.role === 'admin' ? "/admin" : "/student"} 
                        end 
                        className={({isActive}) => `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${isActive ? 'text-brand-primary font-bold bg-brand-primary/5 dark:bg-brand-primary/20' : 'text-gray-500 dark:text-slate-400 font-medium hover:bg-gray-50 dark:hover:bg-slate-800 hover:text-gray-900 dark:hover:text-white'}`}
                    >
                        <LayoutDashboard className="w-4 h-4" />
                        <span className="text-sm">Dashboard</span>
                    </NavLink>
                    
                    {user?.role === 'admin' && (
                        <NavLink 
                            to="/complaints" 
                            className={({isActive}) => `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${isActive ? 'text-brand-primary font-bold bg-brand-primary/5 dark:bg-brand-primary/20' : 'text-gray-500 dark:text-slate-400 font-medium hover:bg-gray-50 dark:hover:bg-slate-800 hover:text-gray-900 dark:hover:text-white'}`}
                        >
                            <History className="w-4 h-4" />
                            <span className="text-sm">History</span>
                        </NavLink>
                    )}
                    
                    <NavLink 
                        to="/support" 
                        className={({isActive}) => `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${isActive ? 'text-brand-primary font-bold bg-brand-primary/5 dark:bg-brand-primary/20' : 'text-gray-500 dark:text-slate-400 font-medium hover:bg-gray-50 dark:hover:bg-slate-800 hover:text-gray-900 dark:hover:text-white'}`}
                    >
                        <HelpCircle className="w-4 h-4" />
                        <span className="text-sm">Resolution Support</span>
                    </NavLink>
                </nav>

                {user?.role === 'student' && (
                    <div className="mt-12 px-2">
                        <button onClick={() => navigate('/student')} className="w-full bg-brand-primary text-white flex items-center justify-center gap-2 py-3 rounded-lg font-semibold text-sm hover:bg-blue-800 transition-colors shadow-md">
                            <Plus className="w-4 h-4" /> New Complaint
                        </button>
                    </div>
                )}
            </div>

            {/* Bottom Navigation */}
            <div className="p-4 space-y-1 mb-2 border-t border-gray-50 dark:border-slate-800">
                <NavLink 
                    to="/settings" 
                    className={({isActive}) => `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${isActive ? 'text-brand-primary font-bold bg-brand-primary/5 dark:bg-brand-primary/20' : 'text-gray-500 dark:text-slate-400 font-medium hover:bg-gray-50 dark:hover:bg-slate-800 hover:text-gray-900 dark:hover:text-white'}`}
                >
                    <Settings className="w-4 h-4" />
                    <span className="text-sm">Settings</span>
                </NavLink>
                <button 
                    onClick={handleLogout} 
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-500 dark:text-slate-400 font-medium hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 transition-colors w-full text-left"
                >
                    <LogOut className="w-4 h-4" />
                    <span className="text-sm">Logout</span>
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
