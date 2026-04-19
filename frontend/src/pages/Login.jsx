import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, Mail, Lock, Landmark, CheckCircle2, ArrowRight } from 'lucide-react';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const data = await login(email, password);
            if (data.role === 'admin') navigate('/admin');
            else navigate('/student');
        } catch (err) {
            setError(err.response?.data?.message || 'Authentication failed');
        }
    };

    return (
        <div className="min-h-screen flex bg-[#f4f6fc] dark:bg-slate-900 transition-colors duration-500">
            {/* Left Side: Branding & Info (Hidden on mobile) */}
            <div className="hidden lg:flex lg:w-1/2 bg-[#0a1f5c] relative overflow-hidden flex-col justify-between p-16 text-white">
                {/* Abstract background patterns */}
                <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] border-[40px] border-white/5 rounded-full"></div>
                <div className="absolute bottom-[-5%] right-[-5%] w-[40%] h-[40%] bg-white/5 rounded-full blur-3xl"></div>
                
                <div className="relative z-10 flex items-center gap-3">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-[#0a1f5c] shadow-lg">
                        <Landmark className="w-6 h-6" />
                    </div>
                    <div>
                        <h1 className="text-xl font-bold tracking-tight">Resolution Atelier</h1>
                        <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-blue-200">Governance Portal</p>
                    </div>
                </div>

                <div className="relative z-10 space-y-8">
                    <h2 className="text-5xl font-bold leading-tight">
                        Smart Complaint <br /> 
                        <span className="text-blue-400">Management System</span>
                    </h2>
                    <p className="text-blue-100 text-lg max-w-md leading-relaxed">
                        A centralized infrastructure designed for rapid resolution, transparent tracking, and citizen-first governance.
                    </p>
                    
                    <div className="space-y-4 pt-4">
                        {[
                            'Real-time status synchronization',
                            'End-to-end encrypted submissions',
                            'Automated resolution prioritization'
                        ].map((text, i) => (
                            <div key={i} className="flex items-center gap-3">
                                <CheckCircle2 className="w-5 h-5 text-blue-400" />
                                <span className="text-sm font-medium text-blue-50">{text}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="relative z-10 flex items-center justify-between text-[11px] font-bold text-blue-300 uppercase tracking-widest border-t border-white/10 pt-8">
                    <span>© 2026 Resolution Atelier</span>
                    <div className="flex gap-6">
                        <span className="hover:text-white cursor-pointer transition-colors">Security Protocol</span>
                        <span className="hover:text-white cursor-pointer transition-colors">Legal Dossier</span>
                    </div>
                </div>
            </div>

            {/* Right Side: Login Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-16">
                <div className="w-full max-w-md">
                    <div className="lg:hidden mb-12 flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#0a1f5c] rounded-xl flex items-center justify-center text-white">
                            <Landmark className="w-6 h-6" />
                        </div>
                        <h1 className="text-xl font-bold text-gray-900 dark:text-white">Resolution Atelier</h1>
                    </div>

                    <div className="mb-10">
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">System Entry</h2>
                        <p className="text-gray-500 dark:text-slate-400 mt-2">Initialize your operative session to access the portal.</p>
                    </div>

                    {error && (
                        <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 p-4 rounded-xl mb-8 text-xs font-bold flex items-center gap-3 animate-shake border border-red-100 dark:border-red-800/30">
                            <ShieldCheck className="w-5 h-5" />
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 dark:text-slate-500 ml-1">Email Dossier</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <Mail className="h-4 w-4 text-gray-400 group-focus-within:text-brand-primary transition-colors" />
                                </div>
                                <input 
                                    type="email" 
                                    required 
                                    placeholder="operative@domain.com"
                                    className="w-full pl-11 pr-5 py-3.5 bg-white dark:bg-slate-800 rounded-xl border border-gray-100 dark:border-slate-700 focus:border-brand-primary dark:focus:border-brand-primary focus:ring-4 focus:ring-brand-primary/5 outline-none transition-all duration-300 text-sm font-medium dark:text-white shadow-sm" 
                                    value={email} 
                                    onChange={(e) => setEmail(e.target.value)} 
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between items-center px-1">
                                <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 dark:text-slate-500">Access Phrase</label>
                                <span className="text-[10px] font-bold text-brand-primary hover:underline cursor-pointer uppercase tracking-widest">Forgot?</span>
                            </div>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <Lock className="h-4 w-4 text-gray-400 group-focus-within:text-brand-primary transition-colors" />
                                </div>
                                <input 
                                    type="password" 
                                    required 
                                    placeholder="••••••••"
                                    className="w-full pl-11 pr-5 py-3.5 bg-white dark:bg-slate-800 rounded-xl border border-gray-100 dark:border-slate-700 focus:border-brand-primary dark:focus:border-brand-primary focus:ring-4 focus:ring-brand-primary/5 outline-none transition-all duration-300 text-sm font-medium dark:text-white shadow-sm" 
                                    value={password} 
                                    onChange={(e) => setPassword(e.target.value)} 
                                />
                            </div>
                        </div>

                        <div className="flex items-center gap-2 px-1">
                            <input type="checkbox" id="remember" className="w-4 h-4 rounded border-gray-300 text-brand-primary focus:ring-brand-primary" />
                            <label htmlFor="remember" className="text-xs font-medium text-gray-500 dark:text-slate-400">Remember this operative session</label>
                        </div>

                        <button 
                            type="submit" 
                            className="w-full bg-[#0a1f5c] text-white font-bold py-4 rounded-xl hover:bg-blue-900 active:scale-[0.98] transition-all duration-300 shadow-xl shadow-blue-900/10 mt-6 flex items-center justify-center gap-2 group"
                        >
                            Initialize Session
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </form>

                    <div className="mt-10 text-center">
                        <p className="text-sm text-gray-500 dark:text-slate-400 font-medium">
                            New operative? <Link to="/signup" className="text-brand-primary hover:text-blue-700 font-bold transition-colors">Register your profile</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
