import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './css/App.css'
import MovieCard from "./components/MovieCard";
import Home from "./pages/Home"
import Favourites from "./pages/Favourites"
import {Routes, Route} from "react-router-dom"
import { MovieProvider } from './context/MovieContext';
import NavBar from './components/NavBar';

function App() {
  const movieNumber = 2;



  return (// we wrap the entire app in MOVIEPROVIDER so all the compeonets have access to the favourite shit
    <MovieProvider> 
      <NavBar />
    <main className = "name-content">
      <Routes>
        <Route path='/' element = {<Home />} />
        <Route path='/favourites' element = {<Favourites />} />
      </Routes>
    </main>
    </MovieProvider>
  )
}

export default App
