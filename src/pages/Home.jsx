import MovieCard from "../components/MovieCard"
import {useEffect, useState} from "react"
import "../css/Home.css"
import { searchMovies, getPopularMovies } from "../services/api"


//notes:
//&& is like an if statment it checks if first side is true then runs next side but if first side isnt it doesnt do anything


function Home(){
    const [searchQuery, setSearchQuery] = useState("")  //the state variable and function to change that variable
    const [movies, setMovies] = useState([])
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true)

    useEffect(() => { //way to declare function
        const loadPopularMovies = async () => { //asyncrynous
            try{
                const popularMovies = await getPopularMovies() //waits
                setMovies(popularMovies)
            } catch(err) {
                console.log(err) //logs error
                setError("Failed to load movies")
            }
            finally{
                setLoading(false) //sets state to false 
            }
        }
        loadPopularMovies() ///cals function 
    }, []) // use effect: (() => {}) left side is the function to call and right side is dependancy array which if changes it calls function - conditional call


    const handleSearch = async (e) => {
        e.preventDefault(); //prevenets default behaviour, which would be refreshing the page everytime
        if(!searchQuery.trim()) return //trim removes all leading and trailing spaces 

        setLoading(true)

        try{
            const searchResults = await searchMovies(searchQuery)
            
            if (searchResults.length === 0) {
                setError(`No movies found for "${searchQuery}"`)
                setMovies([])
            } else {
                setMovies(searchResults)
                setError(null)
            }

        } catch (err){
            console.log(err)
            setError("Failed to search movies...")
            setMovies([])

        } finally{
            setLoading(false)

        }


    };

    return<div className = "home">
        <form onSubmit = {handleSearch} className = "search-form">
            <input type = "text"  //when u submit this, and event object is created which is passed to the function specified - in this case, handle search (e)
            placeholder="search for movies" 
            className="search-input" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)} />
            <button type = "submit" className="search-button">
                search
            </button>
        </form>

        {error && <div className="error-message"> {error}</div>}

        {loading ? (
            <div className="loading">Loading...</div>
        ) : movies.length === 0 && !error ? (
            <div className="no-movies">
                <h2>No movies to display</h2>
                <p>Try searching for a movie or check back later for popular movies.</p>
            </div>
        ) : (
            <div className = "movies-grid">                        
                {movies.map((movie) => 
                     (<MovieCard movie = {movie} key = {movie.id}/>))}  
            </div>
        )}

    </div>

}

export default Home