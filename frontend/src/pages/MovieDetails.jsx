import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Play, Star, Clock, Calendar, ArrowLeft, Music, User, Pause } from 'lucide-react';

const MovieDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [movie, setMovie] = useState(null);
    const [songs, setSongs] = useState([]);
    const [cast, setCast] = useState([]);
    const [loading, setLoading] = useState(true);
    const [currentAudio, setCurrentAudio] = useState(null);
    const [playingSongId, setPlayingSongId] = useState(null);
    const [youtubePlayerUrl, setYoutubePlayerUrl] = useState(null);
    const [progress, setProgress] = useState(0);
    const [currentTime, setCurrentTime] = useState(0);
    const [totalDuration, setTotalDuration] = useState(0);

    // Parse duration string (e.g., "3:34") to seconds
    const parseDuration = (durationStr) => {
        if (!durationStr) return 0;
        const parts = durationStr.split(':');
        if (parts.length === 2) {
            return parseInt(parts[0]) * 60 + parseInt(parts[1]);
        }
        return 0;
    };

    useEffect(() => {
        const fetchData = async () => {
            try {
                const movieRes = await fetch(`http://localhost:8080/movies/${id}`);
                const movieData = await movieRes.json();
                setMovie(movieData);
                if (movieData && movieData.title) {
                    document.title = `MovieStore | ${movieData.title}`;
                }

                const songsRes = await fetch(`http://localhost:8080/movies/${id}/songs`);
                const songsData = await songsRes.json();
                setSongs(songsData);

                const castRes = await fetch(`http://localhost:8080/movies/${id}/actors`);
                const castData = await castRes.json();
                setCast(castData);
            } catch (error) {
                console.error("Error fetching data:", error);
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchData();
        }

        return () => {
            if (currentAudio) {
                currentAudio.pause();
            }
        };
    }, [id]);

    // Unified Timer for both YouTube and Audio
    useEffect(() => {
        let interval;
        if (playingSongId) {
            interval = setInterval(() => {
                if (currentAudio) {
                    // Sync with real audio
                    setCurrentTime(currentAudio.currentTime);
                    if (currentAudio.duration) {
                        setTotalDuration(currentAudio.duration);
                        setProgress((currentAudio.currentTime / currentAudio.duration) * 100);
                    }
                } else {
                    // Manual timer for YouTube
                    setCurrentTime(prev => {
                        const next = prev + 0.1;
                        if (totalDuration > 0) {
                            setProgress((next / totalDuration) * 100);
                        }
                        if (next >= totalDuration && totalDuration > 0) {
                            handlePlaySong({ id: playingSongId }); // Auto-stop
                            return 0;
                        }
                        return next;
                    });
                }
            }, 100);
        } else {
            clearInterval(interval);
        }
        return () => clearInterval(interval);
    }, [playingSongId, currentAudio, totalDuration]);

    const isYoutubeLink = (url) => {
        return url && (url.includes('youtube.com') || url.includes('youtu.be'));
    };

    const getYoutubeEmbedUrl = (url) => {
        let videoId = '';
        if (url.includes('v=')) {
            videoId = url.split('v=')[1].split('&')[0];
        } else if (url.includes('youtu.be/')) {
            videoId = url.split('youtu.be/')[1].split('?')[0];
        }
        return `https://www.youtube.com/embed/${videoId}?autoplay=1&controls=0&modestbranding=1`;
    };

    const formatTime = (time) => {
        if (isNaN(time) || !isFinite(time) || time < 0) return '0:00';
        const minutes = Math.floor(time / 60);
        const seconds = Math.floor(time % 60);
        return `${minutes}:${seconds.toString().padStart(2, '0')}`;
    };

    const handlePlaySong = (song) => {
        if (!song || (!song.audio_url && playingSongId !== song.id)) return;

        // If clicking the same song that is already playing
        if (playingSongId === song.id) {
            if (currentAudio) {
                currentAudio.pause();
                setCurrentAudio(null);
            }
            setYoutubePlayerUrl(null);
            setPlayingSongId(null);
            setProgress(0);
            setCurrentTime(0);
            return;
        }

        // Stop current
        if (currentAudio) {
            currentAudio.pause();
            setCurrentAudio(null);
        }
        setYoutubePlayerUrl(null);
        setPlayingSongId(null);
        setProgress(0);
        setCurrentTime(0);

        // Parse duration for the timer
        const duration = parseDuration(song.duration);
        setTotalDuration(duration);

        // Start new
        if (isYoutubeLink(song.audio_url)) {
            setYoutubePlayerUrl(getYoutubeEmbedUrl(song.audio_url));
            setPlayingSongId(song.id);
        } else {
            const audio = new Audio(song.audio_url);
            audio.play().catch(e => console.error("Playback failed", e));
            setCurrentAudio(audio);
            setPlayingSongId(song.id);
            audio.onended = () => {
                setPlayingSongId(null);
                setProgress(0);
                setCurrentTime(0);
                setCurrentAudio(null);
            };
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-[#121212] flex items-center justify-center">
                <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    if (!movie) {
        return (
            <div className="min-h-screen bg-[#121212] flex flex-col items-center justify-center text-white">
                <h2 className="text-2xl font-bold mb-4">Movie not found</h2>
                <button onClick={() => navigate('/')} className="text-accent hover:underline">Return to Dashboard</button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#121212] flex flex-col">
            <Header />
            
            <main className="flex-1">
                {/* Hero Section with Backdrop */}
                <div className="relative w-full h-[70vh]">
                    <div className="absolute inset-0">
                        <img 
                            src={movie.poster_url || 'https://via.placeholder.com/1920x1080'} 
                            alt={movie.title} 
                            className="w-full h-full object-cover opacity-50"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/80 to-transparent"></div>
                    </div>

                    <div className="absolute bottom-0 left-0 w-full px-8 pb-12 pt-24 flex flex-col md:flex-row gap-8 items-end">
                        {/* Poster Card */}
                        <div className="hidden md:block w-64 rounded-xl overflow-hidden shadow-2xl border border-white/10 shrink-0 transform hover:scale-105 transition-transform duration-500">
                            <img src={movie.poster_url} alt={movie.title} className="w-full h-full object-cover" />
                        </div>

                        {/* Details */}
                        <div className="flex-1 text-white">
                            <button 
                                onClick={() => navigate(-1)}
                                className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors group"
                            >
                                <ArrowLeft className="w-5 h-5 group-hover:-translateX-1 transition-transform" /> Back to Browse
                            </button>

                            <div className="flex items-center gap-4 mb-4">
                                <span className="bg-accent px-3 py-1 rounded text-sm font-bold uppercase tracking-wider">{movie.language || 'English'}</span>
                                <div className="flex items-center gap-1 text-yellow-500">
                                    <Star className="w-5 h-5 fill-current" />
                                    <span className="font-bold text-lg">{movie.rating}</span>
                                </div>
                            </div>

                            <h1 className="text-5xl md:text-6xl font-extrabold mb-4 leading-tight">{movie.title}</h1>

                            <div className="flex flex-wrap items-center gap-6 text-gray-300 text-sm md:text-base mb-8">
                                <span className="flex items-center gap-2"><Calendar className="w-4 h-4" /> {movie.release_year || 'N/A'}</span>
                                <span className="flex items-center gap-2"><Clock className="w-4 h-4" /> {movie.duration}</span>
                                <span className="flex items-center gap-2"><User className="w-4 h-4" /> {movie.director}</span>
                            </div>

                            <div className="flex gap-4">
                                {movie.trailer_url ? (
                                    <button 
                                        onClick={() => window.open(movie.trailer_url, '_blank')}
                                        className="bg-accent text-white px-8 py-3 rounded-full font-bold flex items-center gap-2 hover:bg-red-700 transition-colors shadow-lg shadow-accent/20"
                                    >
                                        <Play className="w-5 h-5 fill-white" /> Watch Trailer
                                    </button>
                                ) : (
                                    <button 
                                        disabled
                                        className="bg-gray-600 text-gray-400 px-8 py-3 rounded-full font-bold flex items-center gap-2 cursor-not-allowed"
                                    >
                                        <Play className="w-5 h-5" /> Trailer Unavailable
                                    </button>
                                )}
                                {/* Removed Add to List button as per request */}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Content Section */}
                <div className="w-full px-8 py-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Left Column: Story & Cast */}
                    <div className="lg:col-span-2 space-y-12">
                        <section>
                            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2 border-l-4 border-accent pl-4">
                                Storyline
                            </h2>
                            <p className="text-gray-300 text-lg leading-relaxed">
                                {movie.description || "No description available for this movie."}
                            </p>
                        </section>

                        {/* Cast Section */}
                        <section>
                            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2 border-l-4 border-accent pl-4">
                                Top Cast
                            </h2>
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                                {cast.length > 0 ? (
                                    cast.map((mc) => (
                                        <div key={mc.actor.actor_id} className="text-center group">
                                            <div className="relative w-full aspect-square mb-3 overflow-hidden rounded-full border-2 border-white/5 group-hover:border-accent transition-colors">
                                                <img 
                                                    src={mc.actor.profile_photo_url || 'https://via.placeholder.com/150'} 
                                                    alt={mc.actor.first_name} 
                                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                                />
                                            </div>
                                            <h4 className="text-white font-bold text-sm sm:text-base leading-tight">
                                                {mc.actor.first_name} {mc.actor.last_name}
                                            </h4>
                                            <p className="text-gray-500 text-xs sm:text-sm mt-0.5">{mc.role}</p>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-gray-500 italic col-span-full">No cast info available.</p>
                                )}
                            </div>
                        </section>

                        {/* Songs Section */}
                        <section>
                             <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2 border-l-4 border-accent pl-4">
                                <Music className="w-6 h-6 text-accent" /> Soundtrack
                            </h2>
                            
                            {songs.length > 0 ? (
                                <div className="space-y-4">
                                    {songs.map((song) => (
                                        <div key={song.id} className="bg-secondary rounded-xl p-4 flex items-center justify-between hover:bg-white/5 transition-colors border border-white/5 group">
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center text-accent font-bold">
                                                    {song.track_number || <Music className="w-5 h-5" />}
                                                </div>
                                                <div>
                                                    <h3 className="font-bold text-white group-hover:text-accent transition-colors">{song.title}</h3>
                                                    <p className="text-sm text-gray-400">
                                                        {song.music_director} • {song.lyricist}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-4">
                                                 <span className="text-sm text-gray-500 font-mono">
                                                     {playingSongId === song.id 
                                                         ? `-${formatTime(totalDuration - currentTime)}`
                                                         : song.duration
                                                     }
                                                 </span>
                                                 {song.audio_url && (
                                                     <button 
                                                         onClick={() => handlePlaySong(song)}
                                                         className={`relative w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                                                             playingSongId === song.id 
                                                             ? 'bg-accent/10 text-accent scale-110' 
                                                             : 'bg-white text-black hover:scale-110'
                                                         }`}
                                                     >
                                                         {/* Circular Progress Path */}
                                                         {playingSongId === song.id && (
                                                             <svg className="absolute inset-0 -rotate-90 w-full h-full">
                                                                 <circle
                                                                     cx="50%"
                                                                     cy="50%"
                                                                     r="21"
                                                                     fill="none"
                                                                     stroke="currentColor"
                                                                     strokeWidth="3"
                                                                     strokeDasharray="131.95"
                                                                     strokeDashoffset={131.95 - (progress / 100) * 131.95}
                                                                     strokeLinecap="round"
                                                                     className="transition-all duration-100 ease-linear"
                                                                 />
                                                             </svg>
                                                         )}

                                                         {playingSongId === song.id ? (
                                                             <Pause className="w-5 h-5 fill-current" />
                                                         ) : (
                                                             <Play className="w-5 h-5 fill-current ml-0.5" />
                                                         )}
                                                     </button>
                                                 )}
                                             </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-gray-500 italic p-6 bg-secondary/50 rounded-xl">
                                    No songs available for this movie.
                                </div>
                            )}
                        </section>
                    </div>

                    {/* Right Column: Info Sidebar */}
                    <div className="space-y-8">
                         <div className="bg-secondary p-6 rounded-2xl border border-white/5">
                            <h3 className="text-lg font-bold text-white mb-4">Movie Info</h3>
                            <ul className="space-y-4">
                                <li className="flex justify-between border-b border-white/5 pb-3">
                                    <span className="text-gray-400">Director</span>
                                    <span className="text-white font-medium">{movie.director}</span>
                                </li>
                                <li className="flex justify-between border-b border-white/5 pb-3">
                                    <span className="text-gray-400">Language</span>
                                    <span className="text-white font-medium">{movie.language}</span>
                                </li>
                                <li className="flex justify-between border-b border-white/5 pb-3">
                                    <span className="text-gray-400">Release Year</span>
                                    <span className="text-white font-medium">{movie.release_year}</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />

            {/* Hidden YouTube Player (Stealth Audio Mode) */}
            {youtubePlayerUrl && (
                <div style={{ position: 'absolute', width: '1px', height: '1px', opacity: 0, overflow: 'hidden', pointerEvents: 'none' }}>
                    <iframe 
                        src={youtubePlayerUrl}
                        allow="autoplay"
                        title="Hidden Player"
                    ></iframe>
                </div>
            )}
        </div>
    );
};

export default MovieDetails;
