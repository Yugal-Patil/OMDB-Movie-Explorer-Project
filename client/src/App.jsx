import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Film } from 'lucide-react';
import Home from './pages/Home';
import MovieDetails from './pages/MovieDetails';
import Favorites from './pages/Favorites';
import { FavoritesProvider } from './context/FavoritesContext';

function App() {
    return (
        <FavoritesProvider>
            <Router>
                <div className="min-h-screen bg-dark text-white flex flex-col">
                    {/* Navbar */}
                    <nav className="bg-black/50 backdrop-blur-md border-b border-gray-800 sticky top-0 z-50">
                        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                            <Link to="/" className="flex items-center gap-2 text-primary font-bold text-2xl tracking-tighter hover:text-red-500 transition">
                                <Film className="w-8 h-8" />
                                <span>OMDB Explorer</span>
                            </Link>
                            <div className="flex gap-6 font-medium">
                                <Link to="/" className="hover:text-primary transition">Search</Link>
                                <Link to="/favorites" className="hover:text-primary transition">Favorites</Link>
                            </div>
                        </div>
                    </nav>

                    {/* Main Content */}
                    <main className="flex-1 container mx-auto px-4 py-8">
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/movie/:id" element={<MovieDetails />} />
                            <Route path="/favorites" element={<Favorites />} />
                        </Routes>
                    </main>

                    {/* Footer */}
                    <footer className="border-t border-gray-800 py-6 text-center text-gray-500 text-sm">
                        <p>&copy; {new Date().getFullYear()} OMDB Movie Explorer. Powered by OMDB API.</p>
                    </footer>
                </div>
            </Router>
        </FavoritesProvider>
    );
}

export default App;
