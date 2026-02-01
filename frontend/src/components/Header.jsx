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
                                className="flex items-center gap-2 bg-accent hover:bg-red-700 px-5 py-2 rounded-full font-bold transition-all text-sm shadow-lg shadow-accent/20 border border-white/10 group text-white"
                            >
                                <LogOut className="w-4 h-4 group-hover:scale-110 transition-transform" />
                                <span className="hidden sm:inline">Logout</span>
                            </button>
                        </>
                    ) : (
                        <button 
                            onClick={() => setIsLoginOpen(true)}
                            className="flex items-center gap-2 bg-accent hover:bg-red-700 px-5 py-2 rounded-full font-bold transition-all text-sm shadow-lg shadow-accent/20 border border-white/10 group text-white"
                        >
                            <User className="w-4 h-4 group-hover:scale-110 transition-transform" />
                            <span>Admin Login</span>
                        </button>
                    )}
                </div>
            </header>

            <AdminLogin isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
        </>
    );
};

export default Header;
