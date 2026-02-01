import React, { useState } from 'react';
import { X, Lock, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AdminLogin = ({ isOpen, onClose }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    if (!isOpen) return null;

    const handleLogin = (e) => {
        e.preventDefault();
        // Hardcoded credentials
        if (username === 'admin' && password === 'admin123') {
            onClose();
            navigate('/admin');
        } else {
            setError('Invalid username or password');
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in">
            <div className="bg-[#1e1e1e] border border-white/10 rounded-2xl w-full max-w-md p-8 shadow-2xl transform transition-all scale-100 relative">
                <button 
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
                >
                    <X className="w-5 h-5" />
                </button>

                <div className="text-center mb-8">
                    <h2 className="text-2xl font-bold text-white mb-2">Admin Access</h2>
                    <p className="text-gray-400 text-sm">Please login to continue to the dashboard</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-6">
                    {error && (
                        <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm p-3 rounded-lg text-center">
                            {error}
                        </div>
                    )}

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-300 ml-1">Username</label>
                        <div className="relative group">
                            <User className="absolute left-4 top-3 w-5 h-5 text-gray-500 group-focus-within:text-accent transition-colors" />
                            <input 
                                type="text" 
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full bg-[#2d2d2d] border border-transparent focus:border-accent/50 text-white rounded-xl py-2.5 pl-12 pr-4 focus:outline-none focus:ring-1 focus:ring-accent/50 transition-all placeholder-gray-500"
                                placeholder="Enter username"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-300 ml-1">Password</label>
                        <div className="relative group">
                            <Lock className="absolute left-4 top-3 w-5 h-5 text-gray-500 group-focus-within:text-accent transition-colors" />
                            <input 
                                type="password" 
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-[#2d2d2d] border border-transparent focus:border-accent/50 text-white rounded-xl py-2.5 pl-12 pr-4 focus:outline-none focus:ring-1 focus:ring-accent/50 transition-all placeholder-gray-500"
                                placeholder="Enter password"
                            />
                        </div>
                    </div>

                    <button 
                        type="submit"
                        className="w-full bg-accent hover:bg-red-700 text-white font-bold py-3 rounded-xl transition-all shadow-lg shadow-accent/20 hover:shadow-accent/40 active:scale-[0.98]"
                    >
                        Login to Dashboard
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AdminLogin;
