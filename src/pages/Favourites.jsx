import "../css/Favorites.css"
import { useMovieContext } from "../context/MovieContext"
import MovieCard from "../components/MovieCard"

function Favourites() {
    const {favourites} = useMovieContext()
    console.log("Favourites component - favourites:", favourites) // Debug log
    
    if(favourites.length === 0) {
        return (
            <div className="favourites-empty">
                <h2>No fav movies yet</h2>
                <p>Start adding movies and they finna appear here bruh</p>
            </div>
        )
    }
    
    return (
        <div className="favourites">
            <h2>Your Favourites</h2>
            <div className="movies-grid">                        
                {favourites.map((movie) => 
                     (<MovieCard movie={movie} key={movie.id}/>))}  
            </div>
        </div>
    )
}

export default Favourites