import { Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import { Heart } from 'lucide-react';

export default function Favorites() {
    const { favorites, removeFavorite } = useFavorites();

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold flex items-center gap-3">
                <Heart className="text-primary fill-current" />
                My Favorites
            </h1>

            {favorites.length === 0 ? (
                <div className="text-center py-20 text-gray-600">
                    <p className="text-xl">You haven't added any favorites yet.</p>
                </div>
            ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                    {favorites.map((movie) => (
                        <div key={movie.imdbID} className="group relative bg-gray-800 rounded-xl overflow-hidden shadow-lg">
                            <Link to={`/movie/${movie.imdbID}`}>
                                <div className="aspect-[2/3] overflow-hidden">
                                    <img
                                        src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450'}
                                        alt={movie.Title}
                                        className="w-full h-full object-cover transition duration-300 group-hover:scale-110"
                                    />
                                </div>
                            </Link>
                            <div className="p-3 absolute top-0 right-0">
                                <button
                                    onClick={() => removeFavorite(movie.imdbID)}
                                    className="bg-black/80 hover:bg-red-600 text-white p-2 rounded-full transition"
                                    title="Remove"
                                >
                                    <span className="sr-only">Remove</span>
                                    <span className="text-xl font-bold leading-none">&times;</span>
                                </button>
                            </div>
                            <div className="p-3">
                                <h3 className="text-white font-semibold truncate text-sm">{movie.Title}</h3>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
