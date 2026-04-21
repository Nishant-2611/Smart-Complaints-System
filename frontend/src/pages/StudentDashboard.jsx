import React, { useState, useEffect } from 'react';
import api from '../services/api';
import ComplaintForm from '../components/ComplaintForm';
import { Plus, Clock, FileText, CheckCircle, ChevronRight, Filter } from 'lucide-react';
import Skeleton, { CardSkeleton, TableRowSkeleton } from '../components/Skeleton';

const StudentDashboard = () => {
    const [complaints, setComplaints] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [loading, setLoading] = useState(true);

    const fetchComplaints = async () => {
        try {
            const response = await api.get('/complaints');
            setComplaints(response.data);
        } catch (error) {
            console.error("Failed to retrieve complaints", error);
        } finally {
            setLoading(false);
        }
    };

    const handleWithdraw = async (id) => {
        if (!window.confirm("Are you sure you want to withdraw this complaint?")) return;
        try {
            await api.delete(`/complaints/${id}`);
            fetchComplaints();
        } catch (error) {
            console.error("Withdrawal failure", error);
            alert(error.response?.data?.message || "Failed to withdraw complaint");
        }
    };

    useEffect(() => {
        fetchComplaints();
    }, []);

    const stats = {
        total: complaints.length,
        pending: complaints.filter(c => c.status === 'Pending').length,
        inProgress: complaints.filter(c => c.status === 'In Progress').length,
        resolved: complaints.filter(c => c.status === 'Resolved').length
    };

    return (
        <div className="p-8 max-w-[1400px] mx-auto space-y-6">
            <header className="flex justify-between items-end mb-8">
                <div className="space-y-1">
                    <h1 className="text-[28px] font-bold text-brand-primary dark:text-white tracking-tight">My Complaints</h1>
                    <p className="text-sm text-gray-500 dark:text-slate-400 mt-1">Manage and track your submitted complaints.</p>
                </div>
                <button 
                    onClick={() => setIsModalOpen(true)} 
                    className="flex items-center gap-2 bg-brand-primary text-white px-6 py-3 rounded-lg hover:bg-blue-800 transition-all shadow-md font-semibold text-sm"
                >
                    <Plus className="w-4 h-4" />
                    Raise New Complaint
                </button>
            </header>

            <section className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {loading ? (
                    <>
                        <CardSkeleton />
                        <CardSkeleton />
                        <CardSkeleton />
                        <CardSkeleton />
                    </>
                ) : [
                    { label: 'Total Complaints', value: stats.total, icon: FileText, color: 'text-brand-primary', bg: 'bg-blue-50 dark:bg-blue-900/20' },
                    { label: 'Pending', value: stats.pending, icon: Clock, color: 'text-orange-500', bg: 'bg-orange-50 dark:bg-orange-900/20' },
                    { label: 'In Progress', value: stats.inProgress, icon: Filter, color: 'text-brand-primary', bg: 'bg-blue-50 dark:bg-blue-900/20' },
                    { label: 'Resolved', value: stats.resolved, icon: CheckCircle, color: 'text-green-500', bg: 'bg-green-50 dark:bg-green-900/20' }
                ].map((stat, i) => (
                    <div key={i} className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-slate-700 flex flex-col justify-between h-36 transition-colors">
                        <div className="flex justify-between items-start">
                            <div className={`w-8 h-8 rounded ${stat.bg} flex items-center justify-center ${stat.color}`}>
                                <stat.icon className="w-4 h-4" />
                            </div>
                            <span className="text-[10px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-widest">Live</span>
                        </div>
                        <div>
                            <p className="text-[10px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-widest mb-1">{stat.label}</p>
                            <p className="text-3xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                        </div>
                    </div>
                ))}
            </section>

            <section className="space-y-6">
                <div className="flex items-center justify-between">
                    <h2 className="text-[15px] font-bold text-brand-primary dark:text-white">Track Complaints</h2>
                    <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-gray-400 dark:text-slate-500">
                        <Filter className="w-3 h-3" /> Filter Complaints
                    </div>
                </div>

                <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 overflow-hidden transition-colors">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-gray-100/50 dark:bg-slate-900/50 text-[10px] font-bold text-gray-500 dark:text-slate-400 uppercase tracking-widest border-b border-gray-100 dark:border-slate-700">
                                    <th className="px-6 py-4">Complaint ID</th>
                                    <th className="px-6 py-4">Title & Details</th>
                                    <th className="px-6 py-4">Department</th>
                                    <th className="px-6 py-4">Urgency</th>
                                    <th className="px-6 py-4 text-center">Status</th>
                                    <th className="px-6 py-4"></th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50 dark:divide-slate-700">
                                {loading ? (
                                    <>
                                        <TableRowSkeleton cols={6} />
                                        <TableRowSkeleton cols={6} />
                                        <TableRowSkeleton cols={6} />
                                    </>
                                ) : complaints.length === 0 ? (
                                    <tr>
                                        <td colSpan="6" className="px-6 py-12 text-center text-gray-500 text-sm font-medium italic">
                                            No complaints found. Click 'Raise New Complaint' to begin.
                                        </td>
                                    </tr>
                                ) : (
                                    complaints.map((complaint) => (
                                        <tr key={complaint.id} className="hover:bg-gray-50/50 dark:hover:bg-slate-900/50 transition-colors group">
                                            <td className="px-6 py-5 text-[11px] font-bold text-brand-primary">#CMP-{String(complaint.id).padStart(5, '0')}</td>
                                            <td className="px-6 py-5 max-w-sm">
                                                <div className="font-bold text-gray-900 dark:text-white text-sm">{complaint.title}</div>
                                                <div className="text-[11px] text-gray-400 dark:text-slate-400 mt-0.5 line-clamp-1">{complaint.description}</div>
                                            </td>
                                            <td className="px-6 py-5">
                                                <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 bg-gray-50 dark:bg-slate-900 rounded text-gray-500 dark:text-slate-400">
                                                    {complaint.category}
                                                </span>
                                            </td>
                                            <td className="px-6 py-5">
                                                <div className="flex items-center gap-2">
                                                    <div className={`w-1.5 h-1.5 rounded-full ${complaint.priority === 'High' ? 'bg-red-500' : complaint.priority === 'Medium' ? 'bg-orange-400' : 'bg-green-400'}`}></div>
                                                    <span className={`text-[11px] font-bold ${complaint.priority === 'High' ? 'text-red-500' : complaint.priority === 'Medium' ? 'text-orange-500' : 'text-green-500'}`}>{complaint.priority}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-5 text-center">
                                                <span className={`px-3 py-1 rounded text-[10px] font-bold uppercase tracking-widest ${complaint.status === 'Resolved' ? 'bg-green-50 text-green-600' : complaint.status === 'Rejected' ? 'bg-red-50 text-red-600' : complaint.status === 'In Progress' ? 'bg-blue-50 text-blue-600' : 'bg-orange-50 text-orange-600'}`}>
                                                    {complaint.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-5 text-right">
                                                <div className="flex justify-end gap-2">
                                                    {complaint.status === 'Pending' && (
                                                        <button 
                                                            onClick={() => handleWithdraw(complaint.id)}
                                                            className="px-3 py-1 text-[10px] font-bold text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-colors"
                                                        >
                                                            Withdraw
                                                        </button>
                                                    )}
                                                    <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors text-gray-400 dark:text-slate-500 group-hover:text-brand-primary dark:group-hover:text-blue-400">
                                                        <ChevronRight className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            <ComplaintForm 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)} 
                onComplaintAdded={fetchComplaints} 
            />
        </div>
    );
};

export default StudentDashboard;
