import "./css/App.css";
import MovieCard from "./components/MovieCard"
import Faviorite from "./pages/Favorites"
import Home from "./pages/Home"
import { Routes, Route } from "react-router-dom"
import NavBar from "./components/NavBar";
import { MovieProvider } from "./contexts/MovieContext";

function App() {
  return (
    <MovieProvider>
      <NavBar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/favorites" element={<Faviorite />} />
        </Routes>
      </main>
    </MovieProvider>
  );
}

export default App
