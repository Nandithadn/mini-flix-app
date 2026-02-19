import { useRef } from 'react'
import MovieCard from './MovieCard'

function MovieRow({ title, movies, onMovieClick, isTop10 = false }) {
    const rowRef = useRef(null)

    const scroll = (direction) => {
        if (rowRef.current) {
            const { scrollLeft, clientWidth } = rowRef.current
            // Scroll by roughly 80% of container width for smoother paging
            const moveBy = clientWidth * 0.8
            const scrollTo = direction === 'left' ? scrollLeft - moveBy : scrollLeft + moveBy
            rowRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' })
        }
    }

    return (
        <div className={`row ${isTop10 ? 'row-top10' : ''}`}>
            <h2 className="row-title">{title}</h2>
            <div className="row-container">
                <button className="scroll-btn left" onClick={() => scroll('left')}>&lsaquo;</button>
                <div className="row-cards" ref={rowRef}>
                    {movies.map((movie, index) => (
                        <MovieCard
                            key={movie._id}
                            movie={movie}
                            onClick={() => onMovieClick(movie._id)}
                            ranking={isTop10 ? index + 1 : null}
                        />
                    ))}
                </div>
                <button className="scroll-btn right" onClick={() => scroll('right')}>&rsaquo;</button>
            </div>
        </div>
    )
}

export default MovieRow
