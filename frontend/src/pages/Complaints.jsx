import React, { useState, useEffect, useContext } from 'react';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { Filter, MoreVertical, Search, CheckCircle2, AlertCircle, Paperclip, Clock, ChevronRight } from 'lucide-react';
import ResolutionModal from '../components/ResolutionModal';
import { TableRowSkeleton } from '../components/Skeleton';

const Complaints = () => {
    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedComplaint, setSelectedComplaint] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const { user } = useContext(AuthContext);
    
    // Filter States
    const [filterCategory, setFilterCategory] = useState('All');
    const [filterStatus, setFilterStatus] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [filteredComplaints, setFilteredComplaints] = useState([]);

    useEffect(() => {
        const fetchComplaints = async () => {
            try {
                const endpoint = user.role === 'admin' ? '/admin/complaints' : '/complaints';
                const response = await api.get(endpoint);
                setComplaints(response.data);
                setFilteredComplaints(response.data);
            } catch (error) {
                console.error("Failed to fetch complaints", error);
            } finally {
                setLoading(false);
            }
        };
        fetchComplaints();
    }, [user]);

    // Handle Filtering
    const applyFilters = () => {
        let result = [...complaints];

        if (filterCategory !== 'All') {
            result = result.filter(c => c.category === filterCategory);
        }

        if (filterStatus !== 'All') {
            result = result.filter(c => c.status === filterStatus);
        }

        if (searchQuery) {
            result = result.filter(c => 
                c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                String(c.id).includes(searchQuery)
            );
        }

        setFilteredComplaints(result);
    };

    const handleResolutionComplete = (id, newStatus) => {
        setComplaints(complaints.map(c => c.id === id ? { ...c, status: newStatus } : c));
    };

    const openResolutionModal = (complaint) => {
        setSelectedComplaint(complaint);
        setIsModalOpen(true);
    };



    return (
        <div className="p-8 max-w-[1400px] mx-auto space-y-6">
            <div className="flex justify-between items-start mb-8">
                <div>
                    <h1 className="text-[28px] font-bold text-gray-900 dark:text-white tracking-tight">History</h1>
                    <p className="text-sm text-gray-500 dark:text-slate-400 mt-1">Manage and review all historical complaint resolutions.</p>
                </div>
            </div>

            <div className="bg-[#f4f7f9] dark:bg-slate-900/50 p-6 rounded-xl border border-gray-100 dark:border-slate-800 flex flex-wrap gap-6 items-end transition-colors">
                <div className="space-y-2">
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 dark:text-slate-500">Category</label>
                    <select 
                        value={filterCategory}
                        onChange={(e) => setFilterCategory(e.target.value)}
                        className="bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-lg px-4 py-2 text-sm font-medium text-gray-600 dark:text-slate-300 outline-none focus:border-brand-primary min-w-[200px]"
                    >
                        <option value="All">All Categories</option>
                        <option value="Hostel">Hostel</option>
                        <option value="Academic">Academic</option>
                        <option value="College">College Administration</option>
                        <option value="Other">Miscellaneous</option>
                    </select>
                </div>
                <div className="space-y-2">
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 dark:text-slate-500">Status</label>
                    <select 
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                        className="bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-lg px-4 py-2 text-sm font-medium text-gray-600 dark:text-slate-300 outline-none focus:border-brand-primary min-w-[200px]"
                    >
                        <option value="All">Any Status</option>
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Resolved">Resolved</option>
                        <option value="Rejected">Rejected</option>
                    </select>
                </div>
                <div className="space-y-2">
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 dark:text-slate-500">Search</label>
                    <div className="bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-lg px-4 py-2 text-sm font-medium text-gray-600 dark:text-slate-300 flex items-center gap-2 min-w-[240px]">
                        <Search className="w-4 h-4 text-gray-400" />
                        <input 
                            type="text" 
                            placeholder="Search by subject or ID..." 
                            className="outline-none w-full bg-transparent"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>
                <button 
                    onClick={applyFilters}
                    className="bg-brand-primary text-white px-6 py-2 rounded-lg font-bold text-[11px] uppercase tracking-widest hover:bg-blue-800 transition-all shadow-sm"
                >
                    Apply Filters
                </button>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 flex flex-col transition-colors">
                <div className="flex-1 overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-gray-50/50 dark:bg-slate-900/50 text-[10px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-widest border-b border-gray-100 dark:border-slate-700">
                                <th className="px-6 py-4">CASE ID</th>
                                <th className="px-6 py-4">SUBJECT</th>
                                <th className="px-6 py-4">INITIATED</th>
                                <th className="px-6 py-4">CATEGORY</th>
                                <th className="px-6 py-4">PRIORITY</th>
                                <th className="px-6 py-4">STATUS</th>
                                <th className="px-6 py-4 text-right">ACTION</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50 dark:divide-slate-700">
                            {loading ? (
                                <>
                                    <TableRowSkeleton cols={7} />
                                    <TableRowSkeleton cols={7} />
                                    <TableRowSkeleton cols={7} />
                                    <TableRowSkeleton cols={7} />
                                    <TableRowSkeleton cols={7} />
                                </>
                            ) : filteredComplaints.length === 0 ? (
                                <tr>
                                    <td colSpan="7" className="px-6 py-8 text-center text-sm text-gray-500">No matching history records found.</td>
                                </tr>
                            ) : (
                                filteredComplaints.map((row) => (
                                    <tr key={row.id} className="hover:bg-gray-50/50 dark:hover:bg-slate-900/50 transition-colors border-b border-gray-50 dark:border-slate-700 last:border-0">
                                        <td className="px-6 py-6 text-[11px] font-bold text-brand-primary">#RES-{String(row.id).padStart(4, '0')}</td>
                                        <td className="px-6 py-6 max-w-xs">
                                            <div className="font-bold text-gray-900 dark:text-white text-sm">{row.title}</div>
                                            <div className="text-[10px] text-gray-400 dark:text-slate-400 mt-0.5 truncate">{row.description}</div>
                                        </td>
                                        <td className="px-6 py-6 text-xs text-gray-500 font-medium">
                                            {new Date(row.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                        </td>
                                        <td className="px-6 py-6">
                                            <span className="text-[10px] font-bold px-3 py-1 bg-blue-50 text-brand-primary rounded-full uppercase tracking-widest">
                                                {row.category}
                                            </span>
                                        </td>
                                        <td className="px-6 py-6">
                                            <span className={`text-[10px] font-bold ${row.priority === 'High' ? 'text-red-500' : row.priority === 'Medium' ? 'text-orange-500' : 'text-gray-400'}`}>
                                                {row.priority}
                                            </span>
                                        </td>
                                        <td className="px-6 py-6">
                                            <div className="flex items-center gap-2 px-3 py-1 bg-green-50 text-green-600 rounded-full w-fit">
                                                <div className="w-1.5 h-1.5 rounded-full bg-green-600"></div>
                                                <span className="text-[10px] font-bold uppercase tracking-widest">{row.status}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-6 text-right">
                                            <div className="flex justify-end gap-3">
                                                {user.role === 'admin' && (row.status === 'Pending' || row.status === 'In Progress') && (
                                                    <button onClick={() => openResolutionModal(row)} className="text-[11px] font-bold text-brand-primary hover:underline">Resolve</button>
                                                )}
                                                <button className="text-gray-300 hover:text-gray-500"><MoreVertical className="w-4 h-4" /></button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
                
                {/* Pagination Placeholder to match design */}
                <div className="p-6 border-t border-gray-50 dark:border-slate-700 flex justify-between items-center bg-white dark:bg-slate-800 transition-colors">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Showing 1 to {filteredComplaints.length} of {filteredComplaints.length} entries</p>
                    <div className="flex items-center gap-2">
                        <button className="w-8 h-8 rounded bg-gray-50 dark:bg-slate-900 flex items-center justify-center text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-700"><ChevronRight className="w-4 h-4 rotate-180" /></button>
                        <button className="w-8 h-8 rounded bg-brand-primary text-white text-xs font-bold shadow-md">1</button>
                        <button className="w-8 h-8 rounded bg-gray-50 dark:bg-slate-900 text-gray-400 dark:text-slate-500 text-xs font-bold hover:bg-gray-100 dark:hover:bg-slate-700">2</button>
                        <button className="w-8 h-8 rounded bg-gray-50 dark:bg-slate-900 flex items-center justify-center text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-700"><ChevronRight className="w-4 h-4" /></button>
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

export default Complaints;
