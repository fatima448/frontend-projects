import { createContext, useState, useContext, useEffect } from "react";

const MovieContext = createContext();

export const useMovieContext = () => useContext(MovieContext);

export const MovieProvider = ({ children }) => {
    const [favorites, setFavorites] = useState([])

    useEffect(() => {
        const storedFavites = localStorage.getItem('favorites');
        if (storedFavites) setFavorites(JSON.parse(storedFavites))
    }, []);

    useEffect(() => { localStorage.setItem('favorites', JSON.stringify(favorites)) }, [favorites]);

    const addToFavorites = (movie) => {
        setFavorites((prevFavites) => [...prevFavites, movie]);
    }

    const removeFromFavorites = (movieId) => {
        setFavorites((prevFavites) => prevFavites.filter((movie) => movie.id !== movieId));
    }

    const isInFavorites = (movieId) => {
        return favorites.some((movie) => movie.id === movieId);
    }

    const value = {
        favorites,
        addToFavorites,
        removeFromFavorites,
        isInFavorites,
    };

    return <MovieContext.Provider value={value}>
        {children}
    </MovieContext.Provider>
}