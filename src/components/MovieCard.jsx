import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "https://placehold.co/500x750/1a2331/f3f6ff?text=No+Poster";

  return (
    <article className="movie-card">
      <Link to={`/movie/${movie.id}`}>
        <img className="movie-poster" src={posterUrl} alt={movie.title} />
        <div className="movie-content">
          <h2 className="movie-title">{movie.title}</h2>
          <p className="movie-meta">
            {movie.release_date || "Date inconnue"} • Note:{" "}
            {movie.vote_average?.toFixed(1) ?? "N/A"}
          </p>
        </div>
      </Link>
    </article>
  );
}

export default MovieCard;
