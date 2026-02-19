function TrailerModal({ url, onClose }) {
    if (!url) return null

    return (
        <div className="modal-overlay trailer-overlay" onClick={onClose}>
            <div className="trailer-content" onClick={(e) => e.stopPropagation()}>
                <button className="trailer-close" onClick={onClose}>&times;</button>
                <iframe
                    width="100%"
                    height="100%"
                    src={url}
                    title="YouTube video player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                ></iframe>
            </div>
        </div>
    )
}

export default TrailerModal
