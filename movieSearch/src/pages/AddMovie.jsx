import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

function AddMovie() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    const movies = JSON.parse(localStorage.getItem("movies")) || [];

    movies.push(data);

    localStorage.setItem("movies", JSON.stringify(movies));

    alert("Movie Added Successfully!");

    reset();
    navigate("/my-movies");
  };

  return (
    <div className="container">

      <h1>Add Movie</h1>

      <form className="movie-form" onSubmit={handleSubmit(onSubmit)}>

        <div className="input-group">
          <input
            type="text"
            placeholder="Movie Title"
            {...register("title", { required: "Movie title is required" })}
          />
          <span>{errors.title?.message}</span>
        </div>

        <div className="input-group">
          <input
            type="text"
            placeholder="Genre"
            {...register("genre", { required: "Genre is required" })}
          />
          <span>{errors.genre?.message}</span>
        </div>

        <div className="input-group">
          <input
            type="number"
            placeholder="Release Year"
            {...register("year", {
              required: "Release year is required",
              min: {
                value: 1900,
                message: "Invalid year",
              },
              max: {
                value: new Date().getFullYear(),
                message: "Invalid year",
              },
            })}
          />
          <span>{errors.year?.message}</span>
        </div>

        <div className="input-group">
          <input
            type="text"
            placeholder="Director"
            {...register("director", {
              required: "Director name is required",
            })}
          />
          <span>{errors.director?.message}</span>
        </div>

        <div className="input-group">
          <input
            type="number"
            step="0.1"
            placeholder="IMDb Rating (1-10)"
            {...register("rating", {
              required: "Rating is required",
              min: {
                value: 1,
                message: "Minimum rating is 1",
              },
              max: {
                value: 10,
                message: "Maximum rating is 10",
              },
            })}
          />
          <span>{errors.rating?.message}</span>
        </div>

        <div className="input-group">
          <input
            type="url"
            placeholder="Poster URL"
            {...register("poster", {
              required: "Poster URL is required",
            })}
          />
          <span>{errors.poster?.message}</span>
        </div>

        <div className="input-group">
          <textarea
            rows="5"
            placeholder="Movie Description"
            {...register("description")}
          />
        </div>

        <button type="submit">
          Add Movie
        </button>

      </form>
    </div>
  );
}

export default AddMovie;