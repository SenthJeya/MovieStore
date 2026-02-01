import React, { useState, useEffect } from 'react';
import { X, Save } from 'lucide-react';
import { toast } from 'react-toastify';

const ActorModal = ({ isOpen, onClose, onSubmit, actor = null }) => {
    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        dob: '',
        nationality: '',
        profile_photo_url: ''
    });

    useEffect(() => {
        if (actor) {
            setFormData({
                first_name: actor.first_name || '',
                last_name: actor.last_name || '',
                dob: actor.dob || '',
                nationality: actor.nationality || '',
                profile_photo_url: actor.profile_photo_url || ''
            });
        } else {
            setFormData({
                first_name: '',
                last_name: '',
                dob: '',
                nationality: '',
                profile_photo_url: ''
            });
        }
    }, [actor, isOpen]);

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (!formData.first_name || !formData.last_name) {
            toast.error("First and Last name are required!");
            return;
        }

        onSubmit(formData);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in p-4 overflow-y-auto">
            <div className="bg-[#1e1e1e] border border-white/10 rounded-2xl w-full max-w-lg my-8 shadow-2xl relative">
                <div className="flex items-center justify-between p-6 border-b border-white/5">
                    <h2 className="text-2xl font-bold text-white">
                        {actor ? 'Edit Actor' : 'Add New Actor'}
                    </h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <label className="text-xs font-medium text-gray-400 uppercase">
                                First Name <span className="text-red-500">*</span>
                            </label>
                            <input 
                                type="text" 
                                value={formData.first_name}
                                onChange={e => setFormData({...formData, first_name: e.target.value})}
                                className="w-full bg-[#2d2d2d] border border-transparent focus:border-accent/50 text-white rounded-lg py-2 px-4 focus:outline-none"
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs font-medium text-gray-400 uppercase">
                                Last Name <span className="text-red-500">*</span>
                            </label>
                            <input 
                                type="text" 
                                value={formData.last_name}
                                onChange={e => setFormData({...formData, last_name: e.target.value})}
                                className="w-full bg-[#2d2d2d] border border-transparent focus:border-accent/50 text-white rounded-lg py-2 px-4 focus:outline-none"
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs font-medium text-gray-400 uppercase">Date of Birth</label>
                            <input 
                                type="date" 
                                value={formData.dob}
                                onChange={e => setFormData({...formData, dob: e.target.value})}
                                className="w-full bg-[#2d2d2d] border border-transparent focus:border-accent/50 text-white rounded-lg py-2 px-4 focus:outline-none"
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs font-medium text-gray-400 uppercase">Nationality</label>
                            <input 
                                type="text" 
                                value={formData.nationality}
                                onChange={e => setFormData({...formData, nationality: e.target.value})}
                                className="w-full bg-[#2d2d2d] border border-transparent focus:border-accent/50 text-white rounded-lg py-2 px-4 focus:outline-none"
                            />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="text-xs font-medium text-gray-400 uppercase">Profile Photo URL</label>
                        <input 
                            type="text" 
                            value={formData.profile_photo_url}
                            onChange={e => setFormData({...formData, profile_photo_url: e.target.value})}
                            className="w-full bg-[#2d2d2d] border border-transparent focus:border-accent/50 text-white rounded-lg py-2 px-4 focus:outline-none"
                        />
                    </div>

                    <div className="pt-4 flex justify-end gap-3">
                        <button 
                            type="button"
                            onClick={onClose}
                            className="px-6 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
                        >
                            Cancel
                        </button>
                        <button 
                            type="submit"
                            className="bg-accent hover:bg-red-700 text-white px-6 py-2 rounded-lg font-bold flex items-center gap-2 transition-colors"
                        >
                            <Save className="w-5 h-5" /> Save Actor
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ActorModal;
