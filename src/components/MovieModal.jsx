import MovieDetails from './MovieDetails'

function MovieModal({ id, onClose }) {
    if (!id) return null

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <MovieDetails id={id} onClose={onClose} isPage={false} />
            </div>
        </div>
    )
}

export default MovieModal
