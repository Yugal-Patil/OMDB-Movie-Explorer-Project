import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, Star, Heart, Calendar, Clock, Film } from 'lucide-react';
import { useFavorites } from '../context/FavoritesContext';

const API_BASE = 'http://localhost:5000/api/movies';

export default function MovieDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);
    const { addFavorite, removeFavorite, isFavorite } = useFavorites();

    useEffect(() => {
        const fetchDetails = async () => {
            try {
                const res = await axios.get(`${API_BASE}/${id}`);
                setMovie(res.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchDetails();
    }, [id]);

    if (loading) return <div className="text-center py-20 text-gray-500">Loading details...</div>;
    if (!movie) return <div className="text-center py-20 text-red-500">Movie not found.</div>;

    const handleFavoriteToggle = () => {
        if (isFavorite(movie.imdbID)) {
            removeFavorite(movie.imdbID);
        } else {
            addFavorite(movie);
        }
    };

    return (
        <div className="max-w-6xl mx-auto">
            <button onClick={() => navigate(-1)} className="flex items-center text-gray-400 hover:text-white mb-6 transition">
                <ArrowLeft className="w-5 h-5 mr-1" /> Back
            </button>

            <div className="grid md:grid-cols-[300px_1fr] lg:grid-cols-[400px_1fr] gap-10">
                {/* Poster Side */}
                <div className="space-y-4">
                    <div className="rounded-xl overflow-hidden shadow-2xl border border-gray-800">
                        <img
                            src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450'}
                            alt={movie.Title}
                            className="w-full h-auto object-cover"
                        />
                    </div>

                    <button
                        onClick={handleFavoriteToggle}
                        className={`w-full py-3 rounded-lg font-bold flex justify-center items-center gap-2 transition ${isFavorite(movie.imdbID) ? 'bg-gray-800 text-red-500 hover:bg-gray-700' : 'bg-primary text-white hover:bg-red-700'}`}
                    >
                        <Heart className={`w-5 h-5 ${isFavorite(movie.imdbID) ? 'fill-current' : ''}`} />
                        {isFavorite(movie.imdbID) ? 'Remove from Favorites' : 'Add to Favorites'}
                    </button>
                </div>

                {/* Info Side */}
                <div className="space-y-6">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-2">{movie.Title}</h1>
                        <div className="flex flex-wrap gap-4 text-sm text-gray-400 items-center">
                            <span className="border border-gray-700 px-2 py-0.5 rounded text-xs">{movie.Rated}</span>
                            <span className="flex items-center"><Calendar className="w-4 h-4 mr-1" /> {movie.Released}</span>
                            <span className="flex items-center"><Clock className="w-4 h-4 mr-1" /> {movie.Runtime}</span>
                            <span className="flex items-center"><Film className="w-4 h-4 mr-1" /> {movie.Genre}</span>
                        </div>
                    </div>

                    {/* Ratings */}
                    <div className="flex gap-4">
                        {movie.Ratings?.map((r, i) => (
                            <div key={i} className="bg-gray-800 p-3 rounded-lg">
                                <p className="text-xs text-gray-500 uppercase tracking-wider">{r.Source}</p>
                                <p className="font-bold text-lg text-accent">{r.Value}</p>
                            </div>
                        ))}
                        <div className="bg-gray-800 p-3 rounded-lg">
                            <p className="text-xs text-gray-500 uppercase tracking-wider">IMDB Votes</p>
                            <p className="font-bold text-lg text-white">{movie.imdbVotes}</p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-xl font-bold border-l-4 border-primary pl-3">Plot</h3>
                        <p className="text-gray-300 leading-relaxed text-lg">{movie.Plot}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-gray-800">
                        <div>
                            <h4 className="text-gray-500 text-sm uppercase mb-1">Director</h4>
                            <p className="text-white font-medium">{movie.Director}</p>
                        </div>
                        <div>
                            <h4 className="text-gray-500 text-sm uppercase mb-1">Writer</h4>
                            <p className="text-white font-medium">{movie.Writer}</p>
                        </div>
                        <div>
                            <h4 className="text-gray-500 text-sm uppercase mb-1">Actors</h4>
                            <p className="text-white font-medium">{movie.Actors}</p>
                        </div>
                        <div>
                            <h4 className="text-gray-500 text-sm uppercase mb-1">Awards</h4>
                            <p className="text-accent font-medium">{movie.Awards}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
