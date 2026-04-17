import MovieCard from "./MovieCard";
import EmptyState from "./EmptyState";

function MovieGrid({ movies, emptyMessage }) {
  if (!movies.length) {
    return <EmptyState message={emptyMessage} />;
  }

  return (
    <section className="movie-grid">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </section>
  );
}

export default MovieGrid;
