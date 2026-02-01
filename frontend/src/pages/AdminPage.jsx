import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import MovieModal from '../components/MovieModal';
import SongModal from '../components/SongModal';
import ActorModal from '../components/ActorModal';
import AlertBox from '../components/AlertBox';
import { Plus, Trash2, Edit2, Film, Users, Music, MoreHorizontal, X, ArrowLeft, UserPlus } from 'lucide-react';
import { toast } from 'react-toastify';

const AdminPage = () => {
    const [activeTab, setActiveTab] = useState('movies');
    const [movies, setMovies] = useState([]);

    useEffect(() => {
        document.title = "MovieStore | Admin Panel";
    }, []);
    const [isMovieModalOpen, setIsMovieModalOpen] = useState(false);
    const [editingMovie, setEditingMovie] = useState(null);

    // Alert Box (Delete Confirmation) State
    const [alertConfig, setAlertConfig] = useState({ 
        isOpen: false, 
        title: '', 
        message: '', 
        onConfirm: () => {} 
    });

    // Actor Management State
    const [actors, setActors] = useState([]);
    const [isActorModalOpen, setIsActorModalOpen] = useState(false);
    const [editingActor, setEditingActor] = useState(null);

    // Cast Management State
    const [managingMovieCast, setManagingMovieCast] = useState(null);
    const [movieCast, setMovieCast] = useState([]);
    const [isAssignActorModalOpen, setIsAssignActorModalOpen] = useState(false);
    const [assignRole, setAssignRole] = useState('');
    const [selectedActorId, setSelectedActorId] = useState('');

    // Song Management State
    const [managingMovieSongs, setManagingMovieSongs] = useState(null); 
    const [songs, setSongs] = useState([]);
    const [isSongModalOpen, setIsSongModalOpen] = useState(false);
    const [editingSong, setEditingSong] = useState(null);

    // Fetch Movies
    const fetchMovies = async () => {
        try {
            const res = await fetch('http://localhost:8080/movies');
            const data = await res.json();
            setMovies(data);
        } catch (error) {
            toast.error("Failed to fetch movies");
        }
    };

    // Fetch Actors
    const fetchActors = async () => {
        try {
            const res = await fetch('http://localhost:8080/actors');
            const data = await res.json();
            setActors(data);
        } catch (error) {
            toast.error("Failed to fetch actors");
        }
    };

    // Fetch Cast for a movie
    const fetchCast = async (movieId) => {
        try {
            const res = await fetch(`http://localhost:8080/movies/${movieId}/actors`);
            const data = await res.json();
            setMovieCast(data);
        } catch (error) {
            toast.error("Failed to fetch cast");
        }
    };

    // Fetch Songs for a movie
    const fetchSongs = async (movieId) => {
        try {
            const res = await fetch(`http://localhost:8080/movies/${movieId}/songs`);
            const data = await res.json();
            setSongs(data);
        } catch (error) {
            toast.error("Failed to fetch songs");
        }
    };

    useEffect(() => {
        if (activeTab === 'movies') {
            fetchMovies();
        } else if (activeTab === 'actors') {
            fetchActors();
        }
    }, [activeTab]);

    // --- MOVIE HANDLERS ---
    const handleAddMovie = async (movieData) => {
        try {
            const res = await fetch('http://localhost:8080/movies', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(movieData)
            });
            if (res.ok) {
                toast.success("Movie added successfully!");
                fetchMovies();
                setIsMovieModalOpen(false);
            } else {
                toast.error("Failed to add movie");
            }
        } catch (error) {
            toast.error("Error adding movie");
        }
    };

    const handleEditMovie = async (movieData) => {
        try {
           const res = await fetch(`http://localhost:8080/movies/${editingMovie.movie_id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(movieData)
            });

            if (res.ok) {
                toast.success("Movie updated successfully!");
                fetchMovies();
                setIsMovieModalOpen(false);
                setEditingMovie(null);
            } else {
                toast.error("Failed to update movie");
            }
        } catch (error) {
            toast.error("Error updating movie");
        }
    };

    const handleDeleteMovie = async (id) => {
        setAlertConfig({
            isOpen: true,
            title: 'Delete Movie',
            message: 'Are you sure you want to delete this movie? All associated songs will also be affected.',
            onConfirm: async () => {
                try {
                    const res = await fetch(`http://localhost:8080/movies/${id}`, { method: 'DELETE' });
                    if (res.ok) {
                        toast.success("Movie deleted successfully");
                        fetchMovies();
                    } else {
                        toast.error("Failed to delete movie");
                    }
                } catch (error) {
                    toast.error("Error deleting movie");
                }
            }
        });
    };

    const openEditMovie = (movie) => {
        setEditingMovie(movie);
        setIsMovieModalOpen(true);
    };

    const openAddMovie = () => {
        setEditingMovie(null);
        setIsMovieModalOpen(true);
    };

    // --- SONG HANDLERS ---
    const openSongManager = (movie) => {
        setManagingMovieSongs(movie);
        fetchSongs(movie.movie_id);
    };

    const closeSongManager = () => {
        setManagingMovieSongs(null);
        setSongs([]);
    };

    const handleAddSong = async (songData) => {
        try {
            const res = await fetch(`http://localhost:8080/movies/${managingMovieSongs.movie_id}/songs`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(songData)
            });
            if (res.ok) {
                toast.success("Song added successfully!");
                fetchSongs(managingMovieSongs.movie_id);
                setIsSongModalOpen(false);
            } else {
                toast.error("Failed to add song");
            }
        } catch (error) {
            toast.error("Error adding song");
        }
    };

    const handleUpdateSong = async (songData) => {
        try {
            const res = await fetch(`http://localhost:8080/songs/${editingSong.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(songData)
            });
            if (res.ok) {
                toast.success("Song updated successfully!");
                fetchSongs(managingMovieSongs.movie_id);
                setIsSongModalOpen(false);
                setEditingSong(null);
            } else {
                toast.error("Failed to update song");
            }
        } catch (error) {
            toast.error("Error updating song");
        }
    };

    const handleDeleteSong = async (id) => {
        setAlertConfig({
            isOpen: true,
            title: 'Delete Song',
            message: 'Are you sure you want to remove this song from the soundtrack?',
            onConfirm: async () => {
                try {
                    const res = await fetch(`http://localhost:8080/songs/${id}`, { method: 'DELETE' });
                    if (res.ok) {
                        toast.success("Song deleted!");
                        fetchSongs(managingMovieSongs.movie_id);
                    } else {
                        toast.error("Failed to delete song");
                    }
                } catch (error) {
                    toast.error("Error deleting song");
                }
            }
        });
    };

    const openAddSong = () => {
        setEditingSong(null);
        setIsSongModalOpen(true);
    };

    const openEditSong = (song) => {
        setEditingSong(song);
        setIsSongModalOpen(true);
    };

    // --- ACTOR HANDLERS ---
    const handleAddActor = async (actorData) => {
        try {
            const res = await fetch('http://localhost:8080/actors', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(actorData)
            });
            if (res.ok) {
                toast.success("Actor added successfully!");
                fetchActors();
                setIsActorModalOpen(false);
            } else {
                toast.error("Failed to add actor");
            }
        } catch (error) {
            toast.error("Error adding actor");
        }
    };

    const handleEditActor = async (actorData) => {
        try {
            const res = await fetch(`http://localhost:8080/actors/${editingActor.actor_id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(actorData)
            });
            if (res.ok) {
                toast.success("Actor updated successfully!");
                fetchActors();
                setIsActorModalOpen(false);
                setEditingActor(null);
            } else {
                toast.error("Failed to update actor");
            }
        } catch (error) {
            toast.error("Error updating actor");
        }
    };

    const handleDeleteActor = async (id) => {
        setAlertConfig({
            isOpen: true,
            title: 'Delete Actor',
            message: 'Are you sure you want to delete this actor?',
            onConfirm: async () => {
                try {
                    const res = await fetch(`http://localhost:8080/actors/${id}`, { method: 'DELETE' });
                    if (res.ok) {
                        toast.success("Actor deleted successfully");
                        fetchActors();
                    } else {
                        toast.error("Failed to delete actor");
                    }
                } catch (error) {
                    toast.error("Error deleting actor");
                }
            }
        });
    };

    const openAddActor = () => {
        setEditingActor(null);
        setIsActorModalOpen(true);
    };

    const openEditActor = (actor) => {
        setEditingActor(actor);
        setIsActorModalOpen(true);
    };

    // --- CAST HANDLERS ---
    const openCastManager = (movie) => {
        setManagingMovieCast(movie);
        fetchCast(movie.movie_id);
    };

    const closeCastManager = () => {
        setManagingMovieCast(null);
        setMovieCast([]);
    };

    const handleAssignActor = async () => {
        if (!selectedActorId || !assignRole) {
            toast.warning("Please select an actor and enter a role");
            return;
        }

        try {
            const res = await fetch(`http://localhost:8080/movies/${managingMovieCast.movie_id}/actors/${selectedActorId}?role=${encodeURIComponent(assignRole)}`, {
                method: 'POST'
            });
            if (res.ok) {
                toast.success("Actor assigned to movie!");
                fetchCast(managingMovieCast.movie_id);
                setIsAssignActorModalOpen(false);
                setSelectedActorId('');
                setAssignRole('');
            } else {
                toast.error("Failed to assign actor");
            }
        } catch (error) {
            toast.error("Error assigning actor");
        }
    };

    const handleRemoveCast = async (actorId) => {
        setAlertConfig({
            isOpen: true,
            title: 'Remove from Cast',
            message: 'Are you sure you want to remove this actor from the cast?',
            onConfirm: async () => {
                try {
                    const res = await fetch(`http://localhost:8080/movies/${managingMovieCast.movie_id}/actors/${actorId}`, {
                        method: 'DELETE'
                    });
                    if (res.ok) {
                        toast.success("Actor removed from cast");
                        fetchCast(managingMovieCast.movie_id);
                    } else {
                        toast.error("Failed to remove actor from cast");
                    }
                } catch (error) {
                    toast.error("Error removing actor");
                }
            }
        });
    };

    // Render Song Manager Interface
    if (managingMovieSongs) {
        return (
            <div className="min-h-screen bg-[#121212] flex flex-col">
                <Header />
                <main className="flex-1 max-w-5xl mx-auto px-6 py-12 w-full">
                    <button onClick={closeSongManager} className="flex items-center gap-2 text-gray-400 hover:text-white mb-6">
                        <ArrowLeft className="w-5 h-5" /> Back to Movies
                    </button>
                    
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h2 className="text-3xl font-bold text-white mb-1">Manage Soundtrack</h2>
                            <p className="text-gray-400">For movie: <span className="text-accent">{managingMovieSongs.title}</span></p>
                        </div>
                        <button onClick={openAddSong} className="bg-accent text-white px-5 py-2.5 rounded-full font-bold flex items-center gap-2 hover:bg-red-700">
                            <Plus className="w-5 h-5" /> Add Song
                        </button>
                    </div>

                    <div className="bg-secondary rounded-2xl border border-white/5 overflow-hidden">
                        {songs.length === 0 ? (
                            <div className="p-12 text-center text-gray-500">No songs added yet.</div>
                        ) : (
                            <div className="divide-y divide-white/5">
                                {songs.map(song => (
                                    <div key={song.id} className="p-4 flex items-center justify-between hover:bg-white/5">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-sm font-bold">
                                                {song.trackNumber}
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-white">{song.title}</h4>
                                                <p className="text-xs text-gray-400">{song.music_director} • {song.duration}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <button 
                                                onClick={() => openEditSong(song)} 
                                                className="bg-white/5 text-gray-400 hover:bg-white hover:text-black p-2.5 rounded-lg transition-colors"
                                                title="Edit Song"
                                            >
                                                <Edit2 className="w-5 h-5" />
                                            </button>
                                            <button 
                                                onClick={() => handleDeleteSong(song.id)} 
                                                className="bg-red-600/20 text-red-400 hover:bg-red-600 hover:text-white p-2.5 rounded-lg transition-colors"
                                                title="Delete Song"
                                            >
                                                <Trash2 className="w-5 h-5" />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </main>
                <SongModal 
                    isOpen={isSongModalOpen} 
                    onClose={() => setIsSongModalOpen(false)} 
                    onSubmit={editingSong ? handleUpdateSong : handleAddSong}
                    song={editingSong}
                />
                <AlertBox 
                    isOpen={alertConfig.isOpen}
                    onClose={() => setAlertConfig({ ...alertConfig, isOpen: false })}
                    onConfirm={alertConfig.onConfirm}
                    title={alertConfig.title}
                    message={alertConfig.message}
                />
            </div>
        );
    }

    // Render Cast Manager Interface
    if (managingMovieCast) {
        return (
            <div className="min-h-screen bg-[#121212] flex flex-col">
                <Header />
                <main className="flex-1 max-w-5xl mx-auto px-6 py-12 w-full">
                    <button onClick={closeCastManager} className="flex items-center gap-2 text-gray-400 hover:text-white mb-6">
                        <ArrowLeft className="w-5 h-5" /> Back to Movies
                    </button>
                    
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h2 className="text-3xl font-bold text-white mb-1">Manage Cast</h2>
                            <p className="text-gray-400">For movie: <span className="text-accent">{managingMovieCast.title}</span></p>
                        </div>
                        <button 
                            onClick={() => {
                                fetchActors();
                                setIsAssignActorModalOpen(true);
                            }} 
                            className="bg-blue-600 text-white px-5 py-2.5 rounded-full font-bold flex items-center gap-2 hover:bg-blue-700 transition-colors"
                        >
                            <UserPlus className="w-5 h-5" /> Add Actor to Cast
                        </button>
                    </div>

                    <div className="bg-secondary rounded-2xl border border-white/5 overflow-hidden">
                        {movieCast.length === 0 ? (
                            <div className="p-12 text-center text-gray-500">No actors assigned to this movie yet.</div>
                        ) : (
                            <div className="divide-y divide-white/5">
                                {movieCast.map(mc => (
                                    <div key={mc.actor.actor_id} className="p-4 flex items-center justify-between hover:bg-white/5">
                                        <div className="flex items-center gap-4">
                                            <img 
                                                src={mc.actor.profile_photo_url || 'https://via.placeholder.com/150'} 
                                                alt={mc.actor.first_name} 
                                                className="w-12 h-12 rounded-full object-cover border border-white/10"
                                            />
                                            <div>
                                                <h4 className="font-bold text-white">{mc.actor.first_name} {mc.actor.last_name}</h4>
                                                <p className="text-xs text-accent">Role: {mc.role}</p>
                                            </div>
                                        </div>
                                        <button 
                                            onClick={() => handleRemoveCast(mc.actor.actor_id)} 
                                            className="bg-red-600/20 text-red-400 hover:bg-red-600 hover:text-white p-2.5 rounded-lg transition-colors"
                                            title="Remove from Cast"
                                        >
                                            <Trash2 className="w-5 h-5" />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Assign Actor Modal (Simple Inline Modal for this demo) */}
                    {isAssignActorModalOpen && (
                        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
                            <div className="bg-[#1e1e1e] border border-white/10 rounded-2xl w-full max-w-md shadow-2xl p-6">
                                <h3 className="text-xl font-bold text-white mb-6">Assign Actor to Movie</h3>
                                <div className="space-y-4">
                                    <div className="space-y-1">
                                        <label className="text-xs font-medium text-gray-400 uppercase">Select Actor</label>
                                        <select 
                                            value={selectedActorId}
                                            onChange={e => setSelectedActorId(e.target.value)}
                                            className="w-full bg-[#2d2d2d] border border-transparent focus:border-accent/50 text-white rounded-lg py-2 px-4 focus:outline-none"
                                        >
                                            <option value="">Choose an actor...</option>
                                            {actors.map(actor => (
                                                <option key={actor.actor_id} value={actor.actor_id}>
                                                    {actor.first_name} {actor.last_name}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-medium text-gray-400 uppercase">Role Name</label>
                                        <input 
                                            type="text" 
                                            placeholder="e.g. Lead Actor, Villain, etc."
                                            value={assignRole}
                                            onChange={e => setAssignRole(e.target.value)}
                                            className="w-full bg-[#2d2d2d] border border-transparent focus:border-accent/50 text-white rounded-lg py-2 px-4 focus:outline-none"
                                        />
                                    </div>
                                    <div className="pt-4 flex gap-3">
                                        <button 
                                            onClick={() => setIsAssignActorModalOpen(false)}
                                            className="flex-1 px-6 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
                                        >
                                            Cancel
                                        </button>
                                        <button 
                                            onClick={handleAssignActor}
                                            className="flex-1 bg-accent hover:bg-red-700 text-white px-6 py-2 rounded-lg font-bold transition-colors"
                                        >
                                            Assign
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </main>
                <AlertBox 
                    isOpen={alertConfig.isOpen}
                    onClose={() => setAlertConfig({ ...alertConfig, isOpen: false })}
                    onConfirm={alertConfig.onConfirm}
                    title={alertConfig.title}
                    message={alertConfig.message}
                />
            </div>
        );
    }

    // Default Admin Dashboard
    return (
        <div className="min-h-screen bg-[#121212] flex flex-col">
            <Header />

            <main className="flex-1 w-full px-6 py-12">
                <div className="flex flex-col md:flex-row gap-8">
                    {/* Sidebar */}
                    <div className="w-full md:w-64 flex-shrink-0">
                        <div className="bg-secondary rounded-2xl p-6 border border-white/5 sticky top-24">
                            <h2 className="text-xl font-bold mb-6 text-white px-2">Admin Panel</h2>
                            <nav className="space-y-2">
                                <button 
                                    onClick={() => setActiveTab('movies')}
                                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'movies' ? 'bg-accent text-white shadow-lg shadow-accent/25' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
                                >
                                    <Film className="w-5 h-5" /> Manage Movies
                                </button>
                                <button 
                                    onClick={() => setActiveTab('actors')}
                                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'actors' ? 'bg-accent text-white shadow-lg shadow-accent/25' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
                                >
                                    <Users className="w-5 h-5" /> Manage Actors
                                </button>
                            </nav>
                        </div>
                    </div>

                    {/* Content Area */}
                    <div className="flex-1">
                        <div className="bg-secondary rounded-2xl border border-white/5 p-8 min-h-[600px]">
                            <div className="flex justify-between items-center mb-8">
                                <h2 className="text-2xl font-bold text-white capitalize">{activeTab} Management</h2>
                                {activeTab === 'movies' && (
                                    <button 
                                        onClick={openAddMovie}
                                        className="bg-white text-black px-5 py-2.5 rounded-full font-bold flex items-center gap-2 hover:bg-gray-200 transition-colors"
                                    >
                                        <Plus className="w-5 h-5" /> Add Movie
                                    </button>
                                )}
                                {activeTab === 'actors' && (
                                    <button 
                                        onClick={openAddActor}
                                        className="bg-white text-black px-5 py-2.5 rounded-full font-bold flex items-center gap-2 hover:bg-gray-200 transition-colors"
                                    >
                                        <Plus className="w-5 h-5" /> Add Actor
                                    </button>
                                )}
                            </div>

                            {activeTab === 'movies' && (
                                <div className="space-y-4">
                                    {[...movies].sort((a, b) => b.movie_id - a.movie_id).map(movie => (
                                        <div key={movie.movie_id} className="bg-[#121212] p-4 rounded-xl flex flex-col sm:flex-row items-center gap-6 border border-white/5 hover:border-white/10 transition-colors">
                                            <img src={movie.poster_url} alt={movie.title} className="w-16 h-24 object-cover rounded shadow-md" />
                                            <div className="flex-1 text-center sm:text-left">
                                                <h3 className="text-xl font-bold text-white">{movie.title}</h3>
                                                <p className="text-sm text-gray-400">{movie.director} • {movie.release_year}</p>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                 <button 
                                                    onClick={() => openCastManager(movie)}
                                                    className="bg-purple-600/20 text-purple-400 hover:bg-purple-600 hover:text-white p-2.5 rounded-lg transition-colors"
                                                    title="Manage Cast"
                                                >
                                                    <Users className="w-5 h-5" />
                                                </button>
                                                 <button 
                                                    onClick={() => openSongManager(movie)}
                                                    className="bg-blue-600/20 text-blue-400 hover:bg-blue-600 hover:text-white p-2.5 rounded-lg transition-colors"
                                                    title="Manage Songs"
                                                >
                                                    <Music className="w-5 h-5" />
                                                </button>
                                                <button 
                                                    onClick={() => openEditMovie(movie)}
                                                    className="bg-white/5 text-gray-300 hover:bg-white hover:text-black p-2.5 rounded-lg transition-colors"
                                                    title="Edit Movie"
                                                >
                                                    <Edit2 className="w-5 h-5" />
                                                </button>
                                                <button 
                                                    onClick={() => handleDeleteMovie(movie.movie_id)}
                                                    className="bg-red-600/20 text-red-400 hover:bg-red-600 hover:text-white p-2.5 rounded-lg transition-colors"
                                                    title="Delete Movie"
                                                >
                                                    <Trash2 className="w-5 h-5" />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {activeTab === 'actors' && (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {actors.map(actor => (
                                        <div key={actor.actor_id} className="bg-[#121212] p-6 rounded-2xl border border-white/5 hover:border-white/10 transition-all flex items-center gap-4">
                                            <img 
                                                src={actor.profile_photo_url || 'https://via.placeholder.com/150'} 
                                                alt={actor.first_name} 
                                                className="w-16 h-16 rounded-full object-cover border-2 border-white/10"
                                            />
                                            <div className="flex-1">
                                                <h3 className="font-bold text-white leading-tight">{actor.first_name} {actor.last_name}</h3>
                                                <p className="text-xs text-gray-500 mt-1">{actor.nationality} • {actor.dob}</p>
                                                <div className="flex gap-2 mt-3">
                                                    <button 
                                                        onClick={() => openEditActor(actor)}
                                                        className="text-gray-400 hover:text-white p-1"
                                                    >
                                                        <Edit2 className="w-4 h-4" />
                                                    </button>
                                                    <button 
                                                        onClick={() => handleDeleteActor(actor.actor_id)}
                                                        className="text-gray-400 hover:text-red-400 p-1"
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </main>
            <Footer />

            <MovieModal 
                isOpen={isMovieModalOpen} 
                onClose={() => setIsMovieModalOpen(false)} 
                onSubmit={editingMovie ? handleEditMovie : handleAddMovie}
                movie={editingMovie}
            />

            <ActorModal 
                isOpen={isActorModalOpen} 
                onClose={() => setIsActorModalOpen(false)} 
                onSubmit={editingActor ? handleEditActor : handleAddActor}
                actor={editingActor}
            />

            <SongModal 
                isOpen={isSongModalOpen} 
                onClose={() => setIsSongModalOpen(false)} 
                onSubmit={editingSong ? handleUpdateSong : handleAddSong}
                song={editingSong}
            />

            <AlertBox 
                isOpen={alertConfig.isOpen}
                onClose={() => setAlertConfig({ ...alertConfig, isOpen: false })}
                onConfirm={alertConfig.onConfirm}
                title={alertConfig.title}
                message={alertConfig.message}
            />
        </div>
    );
};

export default AdminPage;
