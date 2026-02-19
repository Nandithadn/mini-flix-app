function MovieCard({ movie, onClick, ranking }) {
    return (
        <div className={`card-wrapper ${ranking ? 'with-ranking' : ''}`} onClick={onClick}>
            {ranking && <div className="ranking-number">{ranking}</div>}
            <div className="card">
                <img
                    src={movie.image}
                    alt={movie.title}
                    className="card-img"
                    crossOrigin="anonymous"
                    loading="lazy"
                    onError={(e) => { e.target.src = 'https://via.placeholder.com/300x450?text=No+Image'; e.target.onerror = null; }}
                />
                <div className="card-overlay">
                    <p className="card-title">{movie.title}</p>
                    <div className="card-meta">
                        <span className="card-rating-badge">{movie.rating.split('/')[0]}</span>
                        <span className="card-year">{movie.year}</span>
                    </div>
                    <div className="card-btns">
                        <button className="card-btn-play">▶</button>
                        <button className="card-btn-add">+</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default MovieCard
