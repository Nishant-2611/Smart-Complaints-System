import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Support = () => {
    const [feedback, setFeedback] = useState('');
    const [sent, setSent] = useState(false);

    const handleSend = (e) => {
        e.preventDefault();
        // In a real app, send to backend
        setTimeout(() => setSent(true), 500);
        setFeedback('');
    };

    return (
        <div className="p-8 max-w-[1200px] mx-auto space-y-6">
            <div className="mb-8">
                <h1 className="text-[28px] font-bold text-gray-900 dark:text-white tracking-tight">Resolution Support</h1>
                <p className="text-sm text-gray-500 dark:text-slate-400 mt-1">Get assistance with your complaints or submit platform feedback.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Contact Info */}
                <div className="lg:col-span-1 space-y-4">
                    <div className="bg-[#0a1f5c] text-white rounded-xl p-6 shadow-md relative overflow-hidden">
                        <div className="absolute right-[-20px] bottom-[-20px] w-32 h-32 border-[16px] border-white/5 rounded-full"></div>
                        <h3 className="text-lg font-bold mb-4 relative z-10">Resolution CMS Support Team</h3>
                        
                        <div className="space-y-4 relative z-10">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                                    <Phone className="w-4 h-4 text-blue-200" />
                                </div>
                                <div>
                                    <p className="text-[10px] text-blue-300 uppercase tracking-widest font-bold">Helpline</p>
                                    <p className="text-sm font-medium">+1 (800) 555-0199</p>
                                </div>
                            </div>
                            
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                                    <Mail className="w-4 h-4 text-blue-200" />
                                </div>
                                <div>
                                    <p className="text-[10px] text-blue-300 uppercase tracking-widest font-bold">Email Desk</p>
                                    <p className="text-sm font-medium">support@resolutioncms.gov</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                                    <MapPin className="w-4 h-4 text-blue-200" />
                                </div>
                                <div>
                                    <p className="text-[10px] text-blue-300 uppercase tracking-widest font-bold">HQ Office</p>
                                    <p className="text-sm font-medium">Civic Center, Block B, Floor 4</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Feedback Form */}
                <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 p-8 transition-colors">
                    <h2 className="text-[15px] font-bold text-gray-900 dark:text-white mb-6">Send us your feedback</h2>
                    
                    {sent ? (
                        <div className="bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 p-6 rounded-xl border border-green-100 dark:border-green-800/30 text-center flex flex-col items-center">
                            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/40 rounded-full flex items-center justify-center mb-3">
                                <Send className="w-6 h-6 text-green-600 dark:text-green-400" />
                            </div>
                            <h3 className="font-bold">Feedback Received!</h3>
                            <p className="text-sm mt-1 text-green-600/80 dark:text-green-400/80">Thank you for helping us improve the platform.</p>
                            <button onClick={() => setSent(false)} className="mt-4 text-xs font-bold text-green-700 hover:underline">Send another</button>
                        </div>
                    ) : (
                        <form onSubmit={handleSend} className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-[11px] font-bold text-gray-500 uppercase tracking-widest">Message</label>
                                <textarea 
                                    rows="6"
                                    required
                                    value={feedback}
                                    onChange={(e) => setFeedback(e.target.value)}
                                    placeholder="Describe any issues you faced or suggestions for improvement..."
                                    className="w-full px-4 py-3 text-sm border border-gray-200 dark:border-slate-700 rounded-lg focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary/20 bg-gray-50 dark:bg-slate-900 text-gray-700 dark:text-white focus:bg-white dark:focus:bg-slate-900 transition-colors resize-none"
                                />
                            </div>
                            <div className="flex justify-end">
                                <button type="submit" className="bg-brand-primary text-white px-6 py-2.5 rounded-lg text-sm font-bold shadow-md hover:bg-brand-dark transition-colors flex items-center gap-2">
                                    <Send className="w-4 h-4" /> Submit Feedback
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Support;
