import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Star, Play, Clock, TrendingUp, Search } from 'lucide-react';
import { toast } from 'react-toastify';

const Dashboard = () => {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        document.title = "MovieStore | Home";
    }, []);

    useEffect(() => {
        fetch('http://localhost:8080/movies')
            .then(res => res.json())
            .then(data => {
                setMovies(data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to fetch movies", err);
                setLoading(false);
            });
    }, []);

    const filteredMovies = [...movies]
        .sort((a, b) => b.movie_id - a.movie_id)
        .filter(movie => 
            movie.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            movie.director.toLowerCase().includes(searchTerm.toLowerCase()) ||
            movie.language.toLowerCase().includes(searchTerm.toLowerCase())
        );

    return (
        <div className="min-h-screen bg-[#121212] flex flex-col">
            <Header />
            
            <main className="flex-1 w-full px-6 py-8">
                {/* Search / Hero Section */}
                <div className="mb-12 relative group/hero">
                    <div className="absolute inset-0 bg-gradient-to-r from-accent/15 via-purple-600/10 to-transparent rounded-3xl blur-3xl -z-10 transition-opacity group-hover/hero:opacity-75"></div>
                    <div className="bg-secondary/40 backdrop-blur-md border border-white/5 rounded-3xl p-4 md:p-6 shadow-2xl overflow-hidden">
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6 items-center">
                            {/* Left 1/4: Logo */}
                            <div className="md:col-span-1 flex justify-center">
                                <div className="relative group/logo">
                                    <div className="absolute inset-0 bg-accent rounded-full blur-2xl opacity-10 group-hover/logo:opacity-30 transition-opacity animate-pulse"></div>
                                    <img 
                                        src="/MovieStore.png" 
                                        alt="MovieStore Logo" 
                                        className="relative w-full max-w-[260px] h-auto object-contain drop-shadow-[0_0_15px_rgba(255,0,0,0.2)] transform group-hover/logo:scale-105 transition-transform duration-500"
                                    />
                                </div>
                            </div>

                            {/* Right 3/4: Text and Search Bar */}
                            <div className="md:col-span-3 flex flex-col items-start text-left">
                                <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-2 bg-gradient-to-r from-white via-gray-200 to-gray-500 bg-clip-text text-transparent leading-tight">
                                    Discover Your Next Favorite Movie
                                </h1>
                                <p className="text-gray-400 mb-5 max-w-2xl text-base">
                                    Search through our library of cinematic experiences, from blockbusters to indie dramas.
                                </p>
                                
                                <div className="w-full relative group/search">
                                    <input 
                                        type="text" 
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        placeholder="Search by title, director, or language..." 
                                        className="w-full bg-[#0a0a0a]/80 text-white rounded-2xl py-5 px-6 pl-14 focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all shadow-2xl border border-white/5 group-hover/search:border-white/10 text-lg backdrop-blur-xl"
                                    />
                                    <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-accent w-6 h-6 group-focus-within/search:scale-110 transition-transform" />
                                    {searchTerm && (
                                        <button 
                                            onClick={() => setSearchTerm('')}
                                            className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-all bg-white/5 hover:bg-white/10 px-3 py-1 rounded-lg text-sm"
                                        >
                                            Clear
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Movie Grid Section */}
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-bold flex items-center gap-2">
                        <TrendingUp className="text-accent" /> 
                        {searchTerm ? `Results for "${searchTerm}"` : "New Releases"}
                    </h2>
                    <span className="text-sm text-gray-400">{filteredMovies.length} Movies</span>
                </div>

                {loading ? (
                    <div className="flex justify-center py-20">
                        <div className="w-10 h-10 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                        {filteredMovies.length > 0 ? filteredMovies.map((movie) => (
                            <div 
                                key={movie.movie_id} 
                                onClick={() => window.location.href = `/movie/${movie.movie_id}`}
                                className="group bg-secondary rounded-2xl overflow-hidden hover:-translate-y-2 transition-transform duration-300 border border-white/5 shadow-lg cursor-pointer"
                            >
                                <div className="aspect-[2/3] relative overflow-hidden">
                                    <img 
                                        src={movie.poster_url || 'https://via.placeholder.com/300x450'} 
                                        alt={movie.title} 
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1 text-xs font-bold border border-white/10">
                                        <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                                        {movie.rating || 'N/A'}
                                    </div>
                                </div>
                                <div className="p-5">
                                    <h3 className="text-lg font-bold mb-1 truncate group-hover:text-accent transition-colors">{movie.title}</h3>
                                    <p className="text-sm text-gray-400 flex items-center justify-between">
                                        <span>{movie.language}</span>
                                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {movie.release_year}</span>
                                    </p>
                                </div>
                            </div>
                        )) : (
                            <div className="col-span-full text-center py-20 bg-secondary/20 rounded-3xl border border-white/5">
                                <Search className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                                <p className="text-gray-400 text-lg font-medium">No movies match your search "{searchTerm}"</p>
                                <button 
                                    onClick={() => setSearchTerm('')}
                                    className="text-accent hover:underline mt-2"
                                >
                                    Clear all filters
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </main>

            <Footer />
        </div>
    );
};

export default Dashboard;
