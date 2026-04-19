import React, { useState } from 'react';
import { X, Upload, ShieldAlert } from 'lucide-react';
import api from '../services/api';

const ComplaintForm = ({ isOpen, onClose, onComplaintAdded }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState('Hostel');
    const [priority, setPriority] = useState('Medium');
    const [image, setImage] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        const formData = new FormData();
        formData.append('title', title);
        formData.append('description', description);
        formData.append('category', category);
        formData.append('priority', priority);
        if (image) {
            formData.append('image', image);
        }

        try {
            await api.post('/complaints', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            onComplaintAdded();
            setTitle('');
            setDescription('');
            setCategory('Hostel');
            setPriority('Medium');
            setImage(null);
            onClose();
        } catch (err) {
            setError(err.response?.data?.error || err.response?.data?.message || 'Error creating complaint');
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-6">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden border border-gray-100 flex flex-col max-h-[90vh]">
                <div className="flex justify-between items-center p-8 border-b border-gray-100 bg-gray-50/50">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-brand-primary text-white rounded flex items-center justify-center shadow-sm">
                            <ShieldAlert className="w-5 h-5" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-gray-900 tracking-tight">Raise New Complaint</h2>
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-0.5">Submit your concern for review</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-white rounded-lg transition-all text-gray-400 hover:text-gray-600 border border-transparent hover:border-gray-100">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="p-8 overflow-y-auto">
                    {error && <div className="bg-red-50 text-red-600 p-4 rounded-lg mb-8 text-xs font-bold text-center border border-red-100">{error}</div>}
                    
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Complaint Title</label>
                            <input 
                                type="text" 
                                required 
                                placeholder="Enter a brief title for your complaint"
                                className="w-full px-4 py-3 bg-gray-50 rounded-lg border border-gray-100 focus:bg-white focus:border-brand-primary outline-none transition-all font-bold text-sm text-gray-900" 
                                value={title} 
                                onChange={(e) => setTitle(e.target.value)} 
                            />
                        </div>
                        
                        <div className="space-y-2">
                            <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Detailed Description</label>
                            <textarea 
                                required 
                                rows="3" 
                                placeholder="Provide more details about the issue..."
                                className="w-full px-4 py-3 bg-gray-50 rounded-lg border border-gray-100 focus:bg-white focus:border-brand-primary outline-none transition-all font-medium text-sm text-gray-700 resize-none leading-relaxed" 
                                value={description} 
                                onChange={(e) => setDescription(e.target.value)}
                            ></textarea>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Department</label>
                                <select 
                                    className="w-full px-4 py-3 bg-gray-50 rounded-lg border border-gray-100 focus:bg-white focus:border-brand-primary outline-none transition-all font-bold text-sm text-gray-700"
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                >
                                    <option value="Hostel">Hostel Operations</option>
                                    <option value="Academic">Academic Affairs</option>
                                    <option value="College">College Administration</option>
                                    <option value="Other">Miscellaneous Matters</option>
                                </select>
                            </div>
                            
                            <div className="space-y-2">
                                <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Urgency Level</label>
                                <select 
                                    className="w-full px-4 py-3 bg-gray-50 rounded-lg border border-gray-100 focus:bg-white focus:border-brand-primary outline-none transition-all font-bold text-sm text-gray-700"
                                    value={priority}
                                    onChange={(e) => setPriority(e.target.value)}
                                >
                                    <option value="Low">Low Priority</option>
                                    <option value="Medium">Medium Priority</option>
                                    <option value="High">High Priority</option>
                                </select>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Evidence Attachment (Optional)</label>
                            <div className="relative group">
                                <input 
                                    type="file" 
                                    className="absolute inset-0 opacity-0 cursor-pointer z-10" 
                                    onChange={(e) => setImage(e.target.files[0])} 
                                />
                                <div className="w-full px-4 py-6 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200 group-hover:border-brand-primary/30 group-hover:bg-blue-50/30 transition-all flex flex-col items-center justify-center gap-2">
                                    <Upload className="w-5 h-5 text-gray-400 group-hover:text-brand-primary" />
                                    <span className="text-[11px] font-bold text-gray-500 group-hover:text-brand-primary">
                                        {image ? image.name : "Select or drag files to upload as evidence"}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="pt-4 flex justify-end gap-4">
                            <button 
                                type="button" 
                                onClick={onClose} 
                                className="px-6 py-2.5 text-[11px] font-bold text-gray-400 uppercase tracking-widest hover:text-gray-600 transition-all"
                            >
                                Cancel
                            </button>
                            <button 
                                type="submit" 
                                disabled={loading} 
                                className="px-8 py-2.5 bg-brand-primary text-white text-[11px] font-bold uppercase tracking-widest rounded-lg shadow-md hover:bg-blue-800 transition-all disabled:opacity-70"
                            >
                                {loading ? 'Submitting...' : 'Submit Complaint'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ComplaintForm;
