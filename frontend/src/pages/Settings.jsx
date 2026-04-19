import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { ThemeContext } from '../context/ThemeContext';
import api from '../services/api';
import { User, Shield, Lock, Moon, Sun } from 'lucide-react';

const Settings = () => {
    const { user, setUser } = useContext(AuthContext);
    const { isDarkMode, toggleTheme } = useContext(ThemeContext);
    const [name, setName] = useState(user?.name || '');
    const [email, setEmail] = useState(user?.email || '');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSave = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');

        try {
            const res = await api.put('/auth/profile', { name, email, password });
            setMessage('Profile updated successfully.');
            if (res.data.user) {
                setUser({ ...user, name: res.data.user.name, email: res.data.user.email });
            }
            setPassword('');
        } catch (error) {
            setMessage(error.response?.data?.message || 'Error updating profile.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-8 max-w-3xl mx-auto space-y-6">
            <div className="mb-8">
                <h1 className="text-[28px] font-bold text-brand-primary dark:text-white tracking-tight">System Settings</h1>
                <p className="text-sm text-gray-500 dark:text-slate-400 mt-1">Manage your operative profile and security credentials.</p>
            </div>

            {message && (
                <div className={`p-4 rounded-lg text-sm font-bold ${message.includes('success') ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                    {message}
                </div>
            )}

            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 overflow-hidden transition-colors">
                <div className="p-6 border-b border-gray-50 dark:border-slate-700 bg-gray-50/30 dark:bg-slate-900/50 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-full bg-brand-primary text-white flex items-center justify-center text-2xl font-bold shadow-inner">
                            {name.charAt(0)}
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-gray-900 dark:text-white">{name}</h2>
                            <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-widest font-bold text-brand-primary bg-brand-primary/10 px-2 py-0.5 rounded mt-1">
                                <Shield className="w-3 h-3" /> {user?.role}
                            </span>
                        </div>
                    </div>
                    
                    <div className="flex flex-col items-end gap-2">
                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Appearance</label>
                        <button 
                            type="button"
                            onClick={toggleTheme}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 transition-all font-bold text-xs ${isDarkMode ? 'border-brand-primary bg-brand-primary/10 text-brand-primary' : 'border-gray-100 bg-gray-50 text-gray-500'}`}
                        >
                            {isDarkMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                            {isDarkMode ? 'Dark Mode' : 'Light Mode'}
                        </button>
                    </div>
                </div>

                <form onSubmit={handleSave} className="p-6 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-[11px] font-bold text-gray-500 uppercase tracking-widest flex items-center gap-1">
                                <User className="w-3 h-3" /> Full Name
                            </label>
                            <input 
                                type="text" 
                                value={name} 
                                onChange={(e) => setName(e.target.value)}
                                className="w-full px-4 py-2.5 text-sm border border-gray-200 dark:border-slate-600 rounded-lg focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary/20 bg-gray-50 dark:bg-slate-900/50 dark:text-white focus:bg-white dark:focus:bg-slate-900 transition-colors"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[11px] font-bold text-gray-500 uppercase tracking-widest flex items-center gap-1">
                                <User className="w-3 h-3" /> Email Address
                            </label>
                            <input 
                                type="email" 
                                value={email} 
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-4 py-2.5 text-sm border border-gray-200 dark:border-slate-600 rounded-lg focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary/20 bg-gray-50 dark:bg-slate-900/50 dark:text-white focus:bg-white dark:focus:bg-slate-900 transition-colors"
                            />
                        </div>
                    </div>

                    <div className="space-y-2 border-t border-gray-100 dark:border-slate-700 pt-6">
                        <label className="text-[11px] font-bold text-gray-500 uppercase tracking-widest flex items-center gap-1">
                            <Lock className="w-3 h-3" /> Change Password
                        </label>
                        <input 
                            type="password" 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Leave blank to keep current password"
                            className="w-full px-4 py-2.5 text-sm border border-gray-200 dark:border-slate-600 rounded-lg focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary/20 bg-gray-50 dark:bg-slate-900/50 dark:text-white focus:bg-white dark:focus:bg-slate-900 transition-colors max-w-md"
                        />
                    </div>

                    <div className="pt-4 flex justify-end">
                        <button type="submit" disabled={loading} className="bg-brand-primary text-white px-6 py-2.5 rounded-lg text-sm font-bold shadow-md hover:bg-brand-dark transition-colors disabled:opacity-70">
                            {loading ? 'Saving...' : 'Save Profile Settings'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Settings;
