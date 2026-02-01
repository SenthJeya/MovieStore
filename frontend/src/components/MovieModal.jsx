import React, { useState, useEffect } from 'react';
import { X, Save } from 'lucide-react';
import { toast } from 'react-toastify';

const MovieModal = ({ isOpen, onClose, onSubmit, movie = null }) => {
    const [formData, setFormData] = useState({
        title: '',
        director: '',
        duration: '',
        language: '',
        release_year: '',
        rating: '',
        poster_url: '',
        trailer_url: '',
        description: ''
    });

    useEffect(() => {
        if (movie) {
            setFormData({
                title: movie.title || '',
                director: movie.director || '',
                duration: movie.duration || '',
                language: movie.language || '',
                release_year: movie.release_year || '',
                rating: movie.rating || '',
                poster_url: movie.poster_url || '',
                trailer_url: movie.trailer_url || '',
                description: movie.description || ''
            });
        } else {
            setFormData({
                title: '',
                director: '',
                duration: '',
                language: '',
                release_year: '',
                rating: '',
                poster_url: '',
                trailer_url: '',
                description: ''
            });
        }
    }, [movie, isOpen]);

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        
        // Validation for required fields
        if (!formData.title) {
            toast.error("Title is required!");
            return;
        }
        if (!formData.director) {
            toast.error("Director is required!");
            return;
        }
        if (!formData.language) {
            toast.error("Language is required!");
            return;
        }
        if (!formData.release_year) {
            toast.error("Release year is required!");
            return;
        }
        if (!formData.duration) {
            toast.error("Duration is required!");
            return;
        }

        onSubmit(formData);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in p-4 overflow-y-auto">
            <div className="bg-[#1e1e1e] border border-white/10 rounded-2xl w-full max-w-2xl my-8 shadow-2xl relative">
                <div className="flex items-center justify-between p-6 border-b border-white/5">
                    <h2 className="text-2xl font-bold text-white">
                        {movie ? 'Edit Movie' : 'Add New Movie'}
                    </h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <label className="text-xs font-medium text-gray-400 uppercase">
                                Title <span className="text-red-500">*</span>
                            </label>
                            <input 
                                type="text" 
                                value={formData.title}
                                onChange={e => setFormData({...formData, title: e.target.value})}
                                className="w-full bg-[#2d2d2d] border border-transparent focus:border-accent/50 text-white rounded-lg py-2 px-4 focus:outline-none"
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs font-medium text-gray-400 uppercase">
                                Director <span className="text-red-500">*</span>
                            </label>
                            <input 
                                type="text" 
                                value={formData.director}
                                onChange={e => setFormData({...formData, director: e.target.value})}
                                className="w-full bg-[#2d2d2d] border border-transparent focus:border-accent/50 text-white rounded-lg py-2 px-4 focus:outline-none"
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs font-medium text-gray-400 uppercase">
                                Language <span className="text-red-500">*</span>
                            </label>
                            <input 
                                type="text" 
                                value={formData.language}
                                onChange={e => setFormData({...formData, language: e.target.value})}
                                className="w-full bg-[#2d2d2d] border border-transparent focus:border-accent/50 text-white rounded-lg py-2 px-4 focus:outline-none"
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs font-medium text-gray-400 uppercase">
                                Duration <span className="text-red-500">*</span>
                            </label>
                            <input 
                                type="text" 
                                placeholder="e.g. 2h 15m"
                                value={formData.duration}
                                onChange={e => setFormData({...formData, duration: e.target.value})}
                                className="w-full bg-[#2d2d2d] border border-transparent focus:border-accent/50 text-white rounded-lg py-2 px-4 focus:outline-none"
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs font-medium text-gray-400 uppercase">
                                Release Year <span className="text-red-500">*</span>
                            </label>
                            <input 
                                type="number" 
                                value={formData.release_year}
                                onChange={e => setFormData({...formData, release_year: parseInt(e.target.value) || ''})}
                                className="w-full bg-[#2d2d2d] border border-transparent focus:border-accent/50 text-white rounded-lg py-2 px-4 focus:outline-none"
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs font-medium text-gray-400 uppercase">Rating</label>
                            <input 
                                type="number" 
                                step="0.1"
                                max="10"
                                value={formData.rating}
                                onChange={e => setFormData({...formData, rating: parseFloat(e.target.value) || ''})}
                                className="w-full bg-[#2d2d2d] border border-transparent focus:border-accent/50 text-white rounded-lg py-2 px-4 focus:outline-none"
                            />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="text-xs font-medium text-gray-400 uppercase">Poster URL</label>
                        <input 
                            type="text" 
                            value={formData.poster_url}
                            onChange={e => setFormData({...formData, poster_url: e.target.value})}
                            className="w-full bg-[#2d2d2d] border border-transparent focus:border-accent/50 text-white rounded-lg py-2 px-4 focus:outline-none"
                        />
                    </div>

                    <div className="space-y-1">
                        <label className="text-xs font-medium text-gray-400 uppercase">Trailer URL (YouTube Link)</label>
                        <input 
                            type="text" 
                            value={formData.trailer_url}
                            onChange={e => setFormData({...formData, trailer_url: e.target.value})}
                            className="w-full bg-[#2d2d2d] border border-transparent focus:border-accent/50 text-white rounded-lg py-2 px-4 focus:outline-none"
                        />
                    </div>

                    <div className="space-y-1">
                        <label className="text-xs font-medium text-gray-400 uppercase">Description</label>
                        <textarea 
                            rows="4"
                            value={formData.description}
                            onChange={e => setFormData({...formData, description: e.target.value})}
                            className="w-full bg-[#2d2d2d] border border-transparent focus:border-accent/50 text-white rounded-lg py-2 px-4 focus:outline-none resize-none"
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
                            <Save className="w-5 h-5" /> Save Movie
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default MovieModal;
