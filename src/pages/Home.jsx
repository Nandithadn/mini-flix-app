import { useState, useEffect } from 'react'
import axios from 'axios'
import Navbar from '../components/Navbar'
import Banner from '../components/Banner'
import MovieRow from '../components/MovieRow'
import MovieModal from '../components/MovieModal'
import SkeletonCard from '../components/SkeletonCard'

function Home() {
    const [movies, setMovies] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [selectedMovieId, setSelectedMovieId] = useState(null)

    useEffect(() => {
        const fetchMovies = async () => {
            try {
                const res = await axios.get('http://127.0.0.1:5000/api/movies')
                setMovies(res.data)
            } catch (err) {
                setError('Failed to load movies. Make sure the backend is running.')
            } finally {
                // Smooth transition
                setTimeout(() => setLoading(false), 800)
            }
        }
        fetchMovies()
    }, [])

    if (loading) {
        return (
            <div className="home loading-state">
                <Navbar />
                <div className="skeleton-hero"></div>
                <div className="skeleton-row-container">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="skeleton-row">
                            <div className="skeleton-title"></div>
                            <div className="skeleton-cards-flex">
                                {[1, 2, 3, 4, 5, 6].map(j => <SkeletonCard key={j} />)}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        )
    }

    const categories = [
        { title: 'Top 10 Today', name: 'Trending Now', isTop10: true },
        { title: 'Popular on MiniFlix', name: 'Popular on MiniFlix' },
        { title: 'Action Packed', name: 'Action' },
        { title: 'Critically Acclaimed', name: 'Top Rated' },
        { title: 'Laugh Out Loud', name: 'Comedy' },
        { title: 'Compelling Dramas', name: 'Drama' },
        { title: 'Sci-Fi Explorations', name: 'Sci-Fi' },
        { title: 'Heart-Pounding Thrillers', name: 'Thriller' }
    ]

    // Mock "Continue Watching"
    const continueWatching = movies.slice(0, 4)

    return (
        <div className="home">
            <Navbar />
            {error && <p className="error-msg" style={{ padding: '100px 4%' }}>{error}</p>}

            {movies.length > 0 && (
                <>
                    <Banner movie={movies[0]} />

                    <div className="home-content-rows">
                        <MovieRow
                            title="Continue Watching"
                            movies={continueWatching}
                            onMovieClick={(id) => setSelectedMovieId(id)}
                        />

                        {categories.map((cat) => {
                            const filteredMovies = movies.filter(m => m.category === cat.name)
                            return filteredMovies.length > 0 ? (
                                <MovieRow
                                    key={cat.title}
                                    title={cat.title}
                                    movies={filteredMovies}
                                    onMovieClick={(id) => setSelectedMovieId(id)}
                                    isTop10={cat.isTop10}
                                />
                            ) : null
                        })}
                    </div>
                </>
            )}

            <MovieModal id={selectedMovieId} onClose={() => setSelectedMovieId(null)} />
        </div>
    )
}

export default Home
