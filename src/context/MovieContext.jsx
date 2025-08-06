import { createContext, useState, useContext, useEffect } from "react"

/*1. What is Context?
Context is like a global storage box that lets you share data between components without passing it through every level.
Think of it like this:
Without Context: You have to pass data from Parent → Child → Grandchild → Great-grandchild (messy!)
With Context: You put data in a box, and any component can grab it directly (clean!)*/

const MovieContext = createContext()   //creates new storage box called movie context - holds data we want to share

export const useMovieContext = () => useContext(MovieContext) // hool that lets componenets grab data -> like a getter function to access storage box

export const MovieProvider = ({children}) => {     
                                                             //componenet that provides the context to other componenets -> children is a special proop that represnt whatever components are inside this probider
                                                            //IT IS LIKE A WRAPPER THAT GIVES ACCESS TO STORAGE BOX

    const [favourites, setFavourites] = useState([])
    const [loaded, setLoaded] = useState(false)
    useEffect(() => {
        const storedFavs = localStorage.getItem("favourites") //directly to browswer saved favourites and we get them with getITEM and store them to storedfavs
        console.log("Loading from localStorage:", storedFavs) // Debug log

        if(storedFavs) {
            setFavourites(JSON.parse(storedFavs))
        }
        setLoaded(true)

    }, [])

    useEffect(() => {
        if (loaded) {
            localStorage.setItem('favourites', JSON.stringify(favourites))
        }

    }, [favourites, loaded])

    const addToFavourites = (movie) => {
        console.log("Adding movie to favourites:", movie) // Debug log
        setFavourites(prev => [...prev, movie]) //set favs will just set the state to the given movie, but we need prev movies to carry on, so we use the prev and then add movei tot hat array and set the state to that, the ...makes it so it takes everything prev
    }

    const removeFromFavourites = (movieId) => {
        setFavourites(prev => prev.filter(movie => movie.id !== movieId)) //understand these arrow finction fully this line too
    }

    const isFavourite = (movieId) => {
        return favourites.some(movie => movie.id === movieId)
    }

    const value = {
        favourites,
        addToFavourites,
        removeFromFavourites,
        isFavourite
    }
    //we make this because we want all this to be accesible to the children that we wrap in the provider
    //so we make this and then pass it as the value in provider so that all the children will be able to use this.



    
    return <MovieContext.Provider value = {value}>
        {children}
    </MovieContext.Provider>
}

//children is whatver u put inside the componenet
//local storage allows us to store values directly within the browser
//what this file does is define the state and all the functions that we want globally availbel to the children - this is a context