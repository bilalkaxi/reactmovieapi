export default function MovieCard({movie}){
        function onFavorite(){
            alert("You favorite this movie")
        }
    return (
        <>
        <div className="before-movie-card">
        <div className="movie-card">
            <div className="movie-poster">
                <img src={movie.url} alt={movie.title} />
                <div className="movie-overlay">
                    <button className="favorite-btn" onClick={onFavorite}>💖</button>
                </div>
            </div>
            <div className="movie-info">
                <h3>{movie.title}</h3>
                <p>{movie.release_date}</p>
            </div>
        </div>
        </div>
        </>
    )
}