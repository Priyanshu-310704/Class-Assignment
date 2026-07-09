function MyMovies() {

  const movies =
    JSON.parse(localStorage.getItem("movies")) || [];

  return (
    <div className="container">

      <h1>My Movies</h1>

      {movies.length === 0 ? (
        <h2>No Movies Added</h2>
      ) : (
        movies.map((movie, index) => (
          <div
            key={index}
            className="movie-card"
          >
            <img
              src={movie.poster}
              alt={movie.title}
              width="180"
            />

            <h2>{movie.title}</h2>

            <p>Genre : {movie.genre}</p>

            <p>Year : {movie.year}</p>

            <p>Director : {movie.director}</p>

            <p>⭐ {movie.rating}</p>

            <p>{movie.description}</p>

          </div>
        ))
      )}

    </div>
  );
}

export default MyMovies;