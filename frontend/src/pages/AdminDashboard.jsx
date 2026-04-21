import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { 
    ClipboardList, AlertCircle, CheckCircle2, Target, 
    ArrowUpRight, Minus, Lightbulb, Filter, MoreVertical,
    Clock, Smile, Users, ChevronRight, Paperclip
} from 'lucide-react';
import ResolutionModal from '../components/ResolutionModal';
import Skeleton, { CardSkeleton, TableRowSkeleton } from '../components/Skeleton';

const AdminDashboard = () => {
    const [complaints, setComplaints] = useState([]);
    const [selectedComplaint, setSelectedComplaint] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchComplaints = async () => {
            setLoading(true);
            try {
                const response = await api.get('/admin/complaints');
                setComplaints(response.data);
            } catch (error) {
                console.error("Failed to fetch complaints", error);
            } finally {
                setLoading(false);
            }
        };
        fetchComplaints();
    }, []);

    const handleResolutionComplete = (id, newStatus) => {
        setComplaints(complaints.map(c => c.id === id ? { ...c, status: newStatus } : c));
    };

    const openResolutionModal = (complaint) => {
        setSelectedComplaint(complaint);
        setIsModalOpen(true);
    };

    const pendingComplaints = complaints.filter(c => c.status !== 'Resolved' && c.status !== 'Rejected').slice(0, 5);
    
    const resolvedCount = complaints.filter(c => c.status === 'Resolved').length;
    const totalCount = complaints.length;
    const resolutionRate = totalCount > 0 ? ((resolvedCount / totalCount) * 100).toFixed(1) : "0.0";

    const categoryDistribution = ['Hostel', 'Academic', 'College', 'Other'].map(cat => {
        const count = complaints.filter(c => c.category === cat).length;
        const pct = totalCount > 0 ? Math.round((count / totalCount) * 100) : 0;
        return { name: cat, pct, width: `${pct}%` };
    });
    return (
        <div className="p-8 max-w-[1400px] mx-auto space-y-6">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-[28px] font-bold text-brand-primary dark:text-white tracking-tight">Admin Dashboard</h1>
                <p className="text-sm text-gray-500 dark:text-slate-400 mt-1">Manage and resolve student complaints in real-time.</p>
            </div>

            {/* Top 4 Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {loading ? (
                    <>
                        <CardSkeleton />
                        <CardSkeleton />
                        <CardSkeleton />
                        <CardSkeleton />
                    </>
                ) : (
                    <>
                        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-slate-700 flex flex-col justify-between h-36">
                            <div className="flex justify-between items-start">
                                <div className="w-8 h-8 rounded bg-blue-50 flex items-center justify-center text-blue-600">
                                    <ClipboardList className="w-4 h-4" />
                                </div>
                                <span className="text-xs font-bold text-green-500 flex items-center"><ArrowUpRight className="w-3 h-3 mr-0.5" /> Live</span>
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Total Complaints</p>
                                <p className="text-3xl font-bold text-gray-900 dark:text-white">{complaints.length}</p>
                            </div>
                        </div>

                        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 flex flex-col justify-between h-36">
                            <div className="flex justify-between items-start">
                                <div className="w-8 h-8 rounded bg-orange-50 flex items-center justify-center text-orange-500">
                                    <AlertCircle className="w-4 h-4" />
                                </div>
                                <span className="text-xs font-bold text-orange-500 flex items-center"><Minus className="w-3 h-3 mr-0.5" /> Action Req</span>
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Active Pending</p>
                                <p className="text-3xl font-bold text-gray-900 dark:text-white">{complaints.filter(c => c.status === 'Pending' || c.status === 'In Progress').length}</p>
                            </div>
                        </div>

                        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 flex flex-col justify-between h-36">
                            <div className="flex justify-between items-start">
                                <div className="w-8 h-8 rounded bg-green-50 flex items-center justify-center text-green-500">
                                    <CheckCircle2 className="w-4 h-4" />
                                </div>
                                <span className="text-xs font-bold text-green-500 flex items-center"><ArrowUpRight className="w-3 h-3 mr-0.5" /> Done</span>
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Resolved Cases</p>
                                <p className="text-3xl font-bold text-gray-900 dark:text-white">{complaints.filter(c => c.status === 'Resolved').length}</p>
                            </div>
                        </div>

                        <div className="bg-[#0a1f5c] rounded-xl p-6 shadow-md flex flex-col justify-between h-36 relative overflow-hidden text-white">
                            {/* Abstract background element */}
                            <div className="absolute right-[-20px] bottom-[-20px] w-32 h-32 border-[16px] border-white/5 rounded-full"></div>
                            <div className="absolute right-8 top-1/2 -translate-y-1/2 w-16 h-16 border-[8px] border-white/5 rounded-full flex gap-1 items-center justify-center">
                                <div className="w-2 h-2 rounded-full bg-white/20"></div>
                                <div className="w-2 h-2 rounded-full bg-white/20"></div>
                            </div>

                            <div className="relative z-10 w-8 h-8 rounded bg-white/10 flex items-center justify-center">
                                <Target className="w-4 h-4 text-white" />
                            </div>
                            <div className="relative z-10 mt-auto">
                                <p className="text-[10px] font-bold text-blue-200 uppercase tracking-widest mb-1">Resolution Rate</p>
                                <p className="text-3xl font-bold text-white mb-0.5">{resolutionRate}%</p>
                                <p className="text-[9px] text-blue-300">Global system efficiency index</p>
                            </div>
                        </div>
                    </>
                )}
            </div>

            {/* Middle Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Left Column: Category Distribution */}
                <div className="lg:col-span-1 flex flex-col gap-6">
                    <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-slate-700 flex-1">
                        <div className="flex justify-between items-center mb-8">
                            <h2 className="text-[15px] font-bold text-brand-primary dark:text-white">Category Distribution</h2>
                            <button className="text-[11px] font-bold text-brand-primary hover:underline">View All</button>
                        </div>

                        <div className="space-y-6">
                            {categoryDistribution.map((item, i) => (
                                <div key={i}>
                                    <div className="flex justify-between text-xs font-bold text-gray-700 dark:text-slate-300 mb-2">
                                        <span>{item.name}</span>
                                        <span>{item.pct}%</span>
                                    </div>
                                    <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                                        <div className="bg-brand-primary h-full rounded-full" style={{ width: item.width }}></div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-8 bg-blue-50/50 dark:bg-slate-900/50 rounded-xl p-4 border border-blue-100/50 dark:border-slate-700 flex gap-4">
                            <div className="w-8 h-8 rounded-full bg-white dark:bg-slate-800 flex items-center justify-center text-blue-400 shrink-0 shadow-sm">
                                <Lightbulb className="w-4 h-4" />
                            </div>
                            <div>
                                <p className="text-[11px] font-bold text-gray-900 dark:text-white mb-0.5">AI Suggestion</p>
                                <p className="text-[10px] text-gray-500 dark:text-slate-400 leading-tight">Shift Sanitation staff to Sector 7. A 40% spike in cases.</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column: Critical Cases Table */}
                <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 flex flex-col">
                    <div className="p-6 flex justify-between items-center border-b border-gray-50 dark:border-slate-700">
                        <div>
                            <h2 className="text-[15px] font-bold text-brand-primary dark:text-white">Critical Cases: Needs Attention</h2>
                            <p className="text-[11px] text-gray-400 dark:text-slate-400 mt-0.5 font-medium">Showing 5 oldest pending resolutions.</p>
                        </div>
                        <div className="flex gap-2">
                            <button className="p-2 text-gray-400 hover:bg-gray-50 rounded"><Filter className="w-4 h-4" /></button>
                            <button className="p-2 text-gray-400 hover:bg-gray-50 rounded"><MoreVertical className="w-4 h-4" /></button>
                        </div>
                    </div>

                    <div className="flex-1 overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-gray-100/50 dark:bg-slate-900/50 text-[10px] font-bold text-gray-500 dark:text-slate-400 uppercase tracking-widest border-b border-gray-100 dark:border-slate-700">
                                    <th className="px-6 py-4">Complaint ID</th>
                                    <th className="px-6 py-4">Description & Dept</th>
                                    <th className="px-6 py-4">Priority</th>
                                    <th className="px-6 py-4">Status</th>
                                    <th className="px-6 py-4 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50 dark:divide-slate-700">
                                {loading ? (
                                    <>
                                        <TableRowSkeleton cols={5} />
                                        <TableRowSkeleton cols={5} />
                                        <TableRowSkeleton cols={5} />
                                    </>
                                ) : pendingComplaints.length === 0 ? (
                                    <tr><td colSpan="5" className="px-6 py-8 text-center text-gray-500 text-xs">No pending issues.</td></tr>
                                ) : pendingComplaints.map((row, i) => (
                                    <tr key={i} className="hover:bg-gray-50/50 dark:hover:bg-slate-900/50 transition-colors">
                                        <td className="px-6 py-4 text-[11px] font-bold text-brand-primary">#RES-{String(row.id).padStart(4, '0')}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <p className="text-[11px] font-bold text-gray-900 dark:text-white line-clamp-1">{row.title}</p>
                                                {row.image && (
                                                    <a 
                                                        href={`http://localhost:5000/uploads/${row.image}`} 
                                                        target="_blank" 
                                                        rel="noopener noreferrer"
                                                        className="p-1 bg-blue-50 text-brand-primary rounded hover:bg-blue-100 transition-colors"
                                                        title="View Attachment"
                                                    >
                                                        <Paperclip className="w-3 h-3" />
                                                    </a>
                                                )}
                                            </div>
                                            <p className="text-[10px] text-gray-400 mt-0.5">{row.category}</p>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className={`text-[10px] font-bold px-2 py-0.5 rounded w-fit ${row.priority === 'High' ? 'bg-red-50 text-red-600' : row.priority === 'Medium' ? 'bg-orange-50 text-orange-600' : 'bg-green-50 text-green-600'}`}>
                                                {row.priority}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`px-3 py-1 rounded text-[10px] font-bold uppercase tracking-widest ${row.status === 'Resolved' ? 'bg-green-50 text-green-600' : row.status === 'Rejected' ? 'bg-red-50 text-red-600' : 'bg-orange-50 text-orange-600'}`}>
                                                {row.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button onClick={() => openResolutionModal(row)} className="text-[11px] font-bold text-brand-primary hover:underline">Resolve</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    
                    <div className="p-4 border-t border-gray-100 flex items-center justify-center text-[10px] font-bold text-gray-400 uppercase tracking-widest gap-2 hover:text-gray-600 cursor-pointer transition-colors">
                        LOAD FULL ARCHIVE <ChevronRight className="w-3 h-3" />
                    </div>
                </div>
            </div>

            <ResolutionModal 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)} 
                complaint={selectedComplaint} 
                onResolved={handleResolutionComplete} 
            />
        </div>
    );
};

export default AdminDashboard;
