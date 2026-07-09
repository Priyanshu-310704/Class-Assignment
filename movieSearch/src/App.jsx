import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import AddMovie from "./pages/AddMovie";
import MyMovies from "./pages/MyMovies";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add-movie" element={<AddMovie />} />
        <Route path="/my-movies" element={<MyMovies />} />
      </Routes>
    </>
  );
}

export default App;