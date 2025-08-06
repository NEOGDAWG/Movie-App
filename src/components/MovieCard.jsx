import "../css/MovieCard.css"
import { useMovieContext} from "../context/MovieContext"

function MovieCard({movie}){
    const {isFavourite, addToFavourites, removeFromFavourites} = useMovieContext() // importing usemovie context and putting it here makes it sos that when we call this function it gives us access to all the functions on the left side
    const favourite = isFavourite(movie.id)


    function OnFavouriteClick(e){
        e.preventDefault()
        if(favourite) removeFromFavourites(movie.id)
        else addToFavourites(movie)

    }

    return <div className = "movie-card">
        <div className="movie-poster">
            <img src = {`https:///image.tmdb.org/t/p/w500${movie.poster_path}`} alt = {movie.title}/>
            <div className="movie-overlay">
                <button className = {`favourite-btn ${favourite ? "active" : "" }`} onClick ={OnFavouriteClick} >
                    bruh
                </button>
            </div>
        </div>
        <div className = "movie-info">
            <h3>{movie.title}</h3>
            <p>{movie.release_date.split("-")[0]}</p>
        </div>
    </div>
}

export default MovieCard
//understand backtickcs and braces and that fully