import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import Loading from './Loading'
import TrailerModal from './TrailerModal'
import MovieRow from './MovieRow'

function MovieDetails({ id, onClose, isPage = false }) {
    const { id: paramId } = useParams()
    const navigate = useNavigate()
    const [movie, setMovie] = useState(null)
    const [similarMovies, setSimilarMovies] = useState([])
    const [loading, setLoading] = useState(true)
    const [showTrailer, setShowTrailer] = useState(false)

    const movieId = id || paramId

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true)
            try {
                const [movieRes, similarRes] = await Promise.all([
                    axios.get(`http://127.0.0.1:5000/api/movies/${movieId}`),
                    axios.get(`http://127.0.0.1:5000/api/movies/${movieId}/similar`)
                ])
                setMovie(movieRes.data)
                setSimilarMovies(similarRes.data)
            } catch (err) {
                console.error('Error fetching data:', err)
            } finally {
                setLoading(false)
            }
        }
        if (movieId) fetchData()

        // Scroll to top on page view
        if (isPage) window.scrollTo(0, 0)
    }, [movieId, isPage])

    if (loading) return isPage ? <Loading /> : null
    if (!movie) return <div className="error-msg">Movie not found.</div>

    const renderContent = () => (
        <div className={isPage ? "details-container-page" : "modal-container-inner"}>
            <div
                className="details-hero"
                style={{ backgroundImage: `url(${movie.bannerImage})` }}
            >
                <div className="details-hero-overlay"></div>
                {!isPage && <button className="modal-close-btn" onClick={onClose}>&times;</button>}
                {isPage && (
                    <button className="back-btn-float" onClick={() => navigate(-1)}>
                        &larr; Back
                    </button>
                )}

                <div className="details-hero-content">
                    <h1 className="details-title">{movie.title}</h1>
                    <div className="details-tags">
                        <span className="details-rating-badge">{movie.rating}</span>
                        <span className="details-year">{movie.year}</span>
                        <span className="details-duration">{movie.duration}</span>
                    </div>

                    <div className="details-genre-pills">
                        {movie.genre.map(g => <span key={g} className="genre-pill">{g}</span>)}
                    </div>

                    <div className="details-actions">
                        <button className="btn btn-play" onClick={() => setShowTrailer(true)}>
                            ▶ Play Trailer
                        </button>
                        <button className="btn btn-add-list">+ My List</button>
                    </div>
                </div>
            </div>

            <div className="details-info-section">
                <div className="details-main-info">
                    <p className="details-long-desc">{movie.description}</p>
                    <div className="details-credits">
                        <p><span>Starring:</span> {movie.cast.join(', ')}</p>
                        <p><span>Director:</span> {movie.director}</p>
                        <p><span>Language:</span> {movie.language}</p>
                    </div>
                </div>

                {similarMovies.length > 0 && (
                    <div className="similar-movies-section">
                        <h3 className="similar-title">More Like This</h3>
                        <div className="similar-grid">
                            {similarMovies.map(m => (
                                <div
                                    key={m._id}
                                    className="similar-item"
                                    onClick={() => isPage ? navigate(`/movie/${m._id}`) : fetchDataById(m._id)}
                                >
                                    <img src={m.image} alt={m.title} crossorigin="anonymous" />
                                    <div className="similar-item-overlay">
                                        <p>{m.title}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {showTrailer && (
                <TrailerModal url={movie.trailerUrl} onClose={() => setShowTrailer(false)} />
            )}
        </div>
    )

    // Helper for modal similar clicks
    const fetchDataById = async (sid) => {
        setLoading(true)
        try {
            const [movieRes, similarRes] = await Promise.all([
                axios.get(`http://127.0.0.1:5000/api/movies/${sid}`),
                axios.get(`http://127.0.0.1:5000/api/movies/${sid}/similar`)
            ])
            setMovie(movieRes.data)
            setSimilarMovies(similarRes.data)
            document.querySelector('.modal-content').scrollTo(0, 0)
        } catch (err) {
            console.error(err)
        } finally {
            setLoading(false)
        }
    }

    return isPage ? (
        <div className="details-page-wrapper">
            {renderContent()}
        </div>
    ) : renderContent()
}

export default MovieDetails
