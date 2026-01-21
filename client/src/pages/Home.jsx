import { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';

const API_BASE = 'http://localhost:5000/api/movies';

export default function Home() {
    const [query, setQuery] = useState('');
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const { isFavorite } = useFavorites();

    // Debounce search
    useEffect(() => {
        const timer = setTimeout(() => {
            if (query.length > 2) {
                fetchMovies(query);
            }
        }, 500);

        return () => clearTimeout(timer);
    }, [query]);

    const fetchMovies = async (q) => {
        setLoading(true);
        setError('');
        try {
            const res = await axios.get(`${API_BASE}/search`, { params: { q } });
            if (res.data.Response === 'True') {
                setMovies(res.data.Search);
            } else {
                setMovies([]);
                setError(res.data.Error || 'No results found.');
            }
        } catch (err) {
            setError('Failed to fetch movies. Ensure backend is running.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-8">
            {/* Search Hero */}
            <div className="relative max-w-2xl mx-auto">
                <label className="sr-only">Search Movies</label>
                <div className="relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-primary to-purple-600 rounded-lg blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <Search className="h-6 w-6 text-gray-400" />
                        </div>
                        <input
                            type="text"
                            className="block w-full pl-12 pr-4 py-4 bg-gray-900 border border-gray-700 rounded-lg leading-5 text-gray-300 placeholder-gray-500 focus:outline-none focus:bg-black focus:border-primary focus:ring-1 focus:ring-primary sm:text-lg shadow-xl"
                            placeholder="Search for movies, series..."
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            {/* States */}
            {loading && (
                <div className="flex justify-center my-12">
                    <Loader2 className="animate-spin w-10 h-10 text-primary" />
                </div>
            )}

            {error && !loading && (
                <div className="text-center text-gray-400 my-10">
                    <p>{error}</p>
                </div>
            )}

            {/* Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                {movies.map((movie) => (
                    <Link to={`/movie/${movie.imdbID}`} key={movie.imdbID} className="group relative bg-gray-800 rounded-xl overflow-hidden shadow-lg transition transform hover:-translate-y-1 hover:shadow-2xl">
                        <div className="aspect-[2/3] overflow-hidden">
                            <img
                                src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Poster'}
                                alt={movie.Title}
                                className="w-full h-full object-cover transition duration-300 group-hover:scale-110"
                            />
                        </div>
                        <div className="p-4 bg-gradient-to-t from-black via-gray-900 to-transparent absolute bottom-0 w-full pt-16">
                            <h3 className="text-white font-semibold truncate" title={movie.Title}>{movie.Title}</h3>
                            <div className="flex justify-between items-center text-sm text-gray-400 mt-1">
                                <span>{movie.Year}</span>
                                <span className="capitalize border border-gray-600 px-2 rounded text-[10px]">{movie.Type}</span>
                            </div>
                        </div>
                        {isFavorite(movie.imdbID) && (
                            <div className="absolute top-2 right-2 bg-primary text-white p-1 rounded-full shadow-lg">
                                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" /></svg>
                            </div>
                        )}
                    </Link>
                ))}
            </div>

            {!query && !loading && (
                <div className="text-center text-gray-600 mt-20">
                    <Film className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p className="text-xl">Search to begin exploring</p>
                </div>
            )}
        </div>
    );
}
