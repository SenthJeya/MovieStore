import React, { useState, useEffect } from 'react';
import { X, Save, Music } from 'lucide-react';
import { toast } from 'react-toastify';

const SongModal = ({ isOpen, onClose, onSubmit, song = null }) => {
    const [formData, setFormData] = useState({
        title: '',
        duration: '',
        track_number: '',
        music_director: '',
        lyricist: '',
        audio_url: ''
    });

    useEffect(() => {
        if (song) {
            setFormData({
                title: song.title || '',
                duration: song.duration || '',
                track_number: song.track_number || '',
                music_director: song.music_director || '',
                lyricist: song.lyricist || '',
                audio_url: song.audio_url || ''
            });
        } else {
            setFormData({
                title: '',
                duration: '',
                track_number: '',
                music_director: '',
                lyricist: '',
                audio_url: ''
            });
        }
    }, [song, isOpen]);

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();

        // Validation
        if (!formData.title) {
            toast.error("Song title is required!");
            return;
        }
        if (!formData.duration) {
            toast.error("Song duration is required!");
            return;
        }
        if (!formData.track_number) {
            toast.error("Track number is required!");
            return;
        }

        onSubmit(formData);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in p-4">
            <div className="bg-[#1e1e1e] border border-white/10 rounded-xl w-full max-w-lg shadow-2xl relative">
                <div className="flex items-center justify-between p-5 border-b border-white/5">
                    <h2 className="text-xl font-bold text-white flex items-center gap-2">
                        <Music className="text-accent" /> {song ? 'Edit Song' : 'Add New Song'}
                    </h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div className="space-y-1">
                        <label className="text-xs font-medium text-gray-400 uppercase">
                            Song Title <span className="text-red-500">*</span>
                        </label>
                        <input 
                            type="text" 
                            value={formData.title}
                            onChange={e => setFormData({...formData, title: e.target.value})}
                            className="w-full bg-[#2d2d2d] border border-transparent focus:border-accent/50 text-white rounded-lg py-2 px-4 focus:outline-none"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <label className="text-xs font-medium text-gray-400 uppercase">
                                Duration <span className="text-red-500">*</span>
                            </label>
                            <input 
                                type="text" 
                                placeholder="3:45"
                                value={formData.duration}
                                onChange={e => setFormData({...formData, duration: e.target.value})}
                                className="w-full bg-[#2d2d2d] border border-transparent focus:border-accent/50 text-white rounded-lg py-2 px-4 focus:outline-none"
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs font-medium text-gray-400 uppercase">
                                Track No. <span className="text-red-500">*</span>
                            </label>
                            <input 
                                type="number" 
                                value={formData.track_number}
                                onChange={e => setFormData({...formData, track_number: parseInt(e.target.value) || ''})}
                                className="w-full bg-[#2d2d2d] border border-transparent focus:border-accent/50 text-white rounded-lg py-2 px-4 focus:outline-none"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <label className="text-xs font-medium text-gray-400 uppercase">Music Director</label>
                            <input 
                                type="text" 
                                value={formData.music_director}
                                onChange={e => setFormData({...formData, music_director: e.target.value})}
                                className="w-full bg-[#2d2d2d] border border-transparent focus:border-accent/50 text-white rounded-lg py-2 px-4 focus:outline-none"
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs font-medium text-gray-400 uppercase">Lyricist</label>
                            <input 
                                type="text" 
                                value={formData.lyricist}
                                onChange={e => setFormData({...formData, lyricist: e.target.value})}
                                className="w-full bg-[#2d2d2d] border border-transparent focus:border-accent/50 text-white rounded-lg py-2 px-4 focus:outline-none"
                            />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="text-xs font-medium text-gray-400 uppercase">Audio URL</label>
                        <input 
                            type="text" 
                            value={formData.audio_url}
                            onChange={e => setFormData({...formData, audio_url: e.target.value})}
                            className="w-full bg-[#2d2d2d] border border-transparent focus:border-accent/50 text-white rounded-lg py-2 px-4 focus:outline-none"
                        />
                    </div>

                    <div className="pt-4 flex justify-end gap-3">
                        <button 
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
                        >
                            Cancel
                        </button>
                        <button 
                            type="submit"
                            className="bg-accent hover:bg-red-700 text-white px-6 py-2 rounded-lg font-bold flex items-center gap-2 transition-colors"
                        >
                            <Save className="w-4 h-4" /> Save Song
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default SongModal;
