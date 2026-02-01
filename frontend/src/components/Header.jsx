import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Filter, Search, User, LogOut } from 'lucide-react';
import AdminLogin from './AdminLogin';

const Header = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [isLoginOpen, setIsLoginOpen] = useState(false);
    const isAdminPage = location.pathname === '/admin';

    const handleLogout = () => {
        navigate('/');
    };

    return (
        <>
            <header className="bg-primary/95 backdrop-blur-sm sticky top-0 z-50 border-b border-white/10 px-6 py-4 grid grid-cols-2 md:grid-cols-3 items-center">
                {/* Left: Logo only */}
                <div className="flex justify-start">
                    {/* Logo removed */}
                </div>

                {/* Center: Brand Name only */}
                <div className="hidden md:flex justify-center">
                    <Link to="/" className="hover:opacity-90 transition-opacity">
                        <span className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-accent to-red-600 bg-clip-text text-transparent tracking-tight">
                            MovieStore
                        </span>
                    </Link>
                </div>

                {/* Right Side: Admin Actions */}
                <div className="flex justify-end items-center gap-4">
                    {isAdminPage ? (
                        <>
                             <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-accent to-purple-600 p-[2px] cursor-pointer hover:scale-105 transition-transform">
                                 <div className="w-full h-full rounded-full bg-secondary flex items-center justify-center overflow-hidden">
                                    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" />
                                 </div>
                            </div>
                            <button 
                                onClick={handleLogout}
                                className="flex items-center gap-2 bg-secondary/50 hover:bg-accent/10 px-4 py-2 rounded-full font-medium transition-all text-sm border border-white/5 hover:border-accent/40 group text-red-400"
                            >
                                <LogOut className="w-4 h-4" />
                                <span className="hidden sm:inline">Logout</span>
                            </button>
                        </>
                    ) : (
                        <button 
                            onClick={() => setIsLoginOpen(true)}
                            className="flex items-center gap-2 bg-secondary/50 hover:bg-accent/10 px-4 py-2 rounded-full font-medium transition-all text-sm border border-white/5 hover:border-accent/40 group"
                        >
                            <User className="w-4 h-4 text-gray-400 group-hover:text-accent" />
                            <span className="group-hover:text-white text-gray-300">Admin</span>
                        </button>
                    )}
                </div>
            </header>

            <AdminLogin isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
        </>
    );
};

export default Header;
