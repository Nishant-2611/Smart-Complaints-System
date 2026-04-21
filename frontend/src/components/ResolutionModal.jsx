import React, { useState } from 'react';
import { X, CheckCircle2, AlertTriangle, Send, Paperclip, ExternalLink, Clock } from 'lucide-react';
import api from '../services/api';

const ResolutionModal = ({ isOpen, onClose, complaint, onResolved }) => {
    const complaintId = complaint?.id;
    const [status, setStatus] = useState('Resolved');
    const [remark, setRemark] = useState('');
    const [loading, setLoading] = useState(false);
    const [feedback, setFeedback] = useState({ type: '', msg: '' });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.put(`/admin/update-status/${complaintId}`, {
                status,
                remark
            });
            setFeedback({ type: 'success', msg: `Complaint ${status} successfully!` });
            setTimeout(() => {
                onResolved(complaintId, status);
                onClose();
                setFeedback({ type: '', msg: '' });
            }, 1500);
        } catch (error) {
            console.error("Resolution failed", error);
            setFeedback({ type: 'error', msg: 'Failed to update resolution. Please try again.' });
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[60] p-6">
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-lg overflow-hidden border border-gray-100 dark:border-slate-700 flex flex-col transition-colors">
                <div className="flex justify-between items-center p-6 border-b border-gray-100 dark:border-slate-700 bg-gray-50/50 dark:bg-slate-900/50">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-brand-primary text-white rounded flex items-center justify-center">
                            <CheckCircle2 className="w-4 h-4" />
                        </div>
                        <h2 className="text-lg font-bold text-gray-900 dark:text-white tracking-tight">Resolve Complaint</h2>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-white dark:hover:bg-slate-700 rounded-lg transition-all text-gray-400 hover:text-gray-600 dark:hover:text-white">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="p-6">
                    {feedback.msg && (
                        <div className={`mb-4 p-3 rounded-lg text-xs font-bold text-center ${feedback.type === 'success' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                            {feedback.msg}
                        </div>
                    )}
                    {complaint?.image && (
                        <div className="mb-6 p-4 bg-blue-50 dark:bg-slate-900/50 border border-blue-100 dark:border-slate-700 rounded-lg flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-white dark:bg-slate-800 rounded-lg flex items-center justify-center text-brand-primary shadow-sm">
                                    <Paperclip className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold text-blue-400 dark:text-blue-300 uppercase tracking-widest">Evidence Attachment</p>
                                    <p className="text-xs font-bold text-brand-primary dark:text-blue-200 truncate max-w-[200px]">{complaint.image}</p>
                                </div>
                            </div>
                            <a 
                                href={`http://localhost:5000/uploads/${complaint.image}`} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 bg-brand-primary text-white px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-blue-800 transition-all shadow-sm"
                            >
                                <ExternalLink className="w-3 h-3" /> View Proof
                            </a>
                        </div>
                    )}
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-3">
                            <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Resolution Outcome</label>
                            <div className="grid grid-cols-3 gap-3">
                                <button 
                                    type="button"
                                    onClick={() => setStatus('In Progress')}
                                    className={`flex flex-col items-center justify-center gap-1 py-3 rounded-lg border-2 transition-all font-bold text-[10px] uppercase tracking-wider ${status === 'In Progress' ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400' : 'border-gray-100 dark:border-slate-700 bg-gray-50 dark:bg-slate-900 text-gray-400 dark:text-slate-500 hover:border-gray-200 dark:hover:border-slate-600'}`}
                                >
                                    <Clock className="w-4 h-4" /> Investigating
                                </button>
                                <button 
                                    type="button"
                                    onClick={() => setStatus('Resolved')}
                                    className={`flex flex-col items-center justify-center gap-1 py-3 rounded-lg border-2 transition-all font-bold text-[10px] uppercase tracking-wider ${status === 'Resolved' ? 'border-green-500 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400' : 'border-gray-100 dark:border-slate-700 bg-gray-50 dark:bg-slate-900 text-gray-400 dark:text-slate-500 hover:border-gray-200 dark:hover:border-slate-600'}`}
                                >
                                    <CheckCircle2 className="w-4 h-4" /> Resolved
                                </button>
                                <button 
                                    type="button"
                                    onClick={() => setStatus('Rejected')}
                                    className={`flex flex-col items-center justify-center gap-1 py-3 rounded-lg border-2 transition-all font-bold text-[10px] uppercase tracking-wider ${status === 'Rejected' ? 'border-red-500 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400' : 'border-gray-100 dark:border-slate-700 bg-gray-50 dark:bg-slate-900 text-gray-400 dark:text-slate-500 hover:border-gray-200 dark:hover:border-slate-600'}`}
                                >
                                    <AlertTriangle className="w-4 h-4" /> Rejected
                                </button>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Admin Remarks</label>
                            <textarea 
                                required 
                                rows="4" 
                                placeholder="Provide a justification for this outcome..."
                                className="w-full px-4 py-3 bg-gray-50 dark:bg-slate-900 rounded-lg border border-gray-100 dark:border-slate-700 focus:bg-white dark:focus:bg-slate-800 focus:border-brand-primary outline-none transition-all font-medium text-sm text-gray-700 dark:text-white resize-none leading-relaxed" 
                                value={remark} 
                                onChange={(e) => setRemark(e.target.value)}
                            ></textarea>
                        </div>

                        <div className="pt-2 flex justify-end gap-3">
                            <button 
                                type="button" 
                                onClick={onClose} 
                                className="px-4 py-2 text-[11px] font-bold text-gray-400 uppercase tracking-widest hover:text-gray-600 transition-all"
                            >
                                Cancel
                            </button>
                            <button 
                                type="submit" 
                                disabled={loading || !!feedback.msg} 
                                className={`px-6 py-2 ${status === 'Rejected' ? 'bg-red-600 hover:bg-red-700' : status === 'In Progress' ? 'bg-blue-600 hover:bg-blue-700' : 'bg-brand-primary hover:bg-blue-800'} text-white text-[11px] font-bold uppercase tracking-widest rounded-lg shadow-md transition-all flex items-center gap-2 ${(loading || !!feedback.msg) ? 'opacity-70' : ''}`}
                            >
                                <Send className="w-3 h-3" /> {loading ? 'Processing...' : feedback.msg ? 'Done' : 'Submit Update'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ResolutionModal;
