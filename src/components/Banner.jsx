import { useNavigate } from 'react-router-dom'

function Banner({ movie }) {
    const navigate = useNavigate()
    if (!movie) return null

    return (
        <header className="hero">
            <div
                className="hero-backdrop"
                style={{
                    backgroundImage: `url(${movie.bannerImage})`,
                    backgroundColor: '#111' // Fallback color
                }}
            ></div>
            <div className="hero-overlay"></div>

            <div className="hero-content">
                <h1 className="hero-title">{movie.title}</h1>
                <div className="hero-meta">
                    <span className="meta-year">{movie.year}</span>
                    <span className="meta-rating">{movie.rating}</span>
                    <span className="meta-genre">{movie.genre}</span>
                </div>
                <p className="hero-desc">{movie.description}</p>
                <div className="hero-btns">
                    <button className="btn btn-play">▶ Play</button>
                    <button
                        className="btn btn-info"
                        onClick={() => navigate(`/movie/${movie._id}`)}
                    >
                        ℹ More Info
                    </button>
                </div>
            </div>
        </header>
    )
}

export default Banner
