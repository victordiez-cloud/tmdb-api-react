import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { IMAGE_BASE_URL, hasTmdbCredentials } from "../config/env";
import { getMovieDetails } from "../services/tmdbService";

function MovieDetailsPage() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorState, setErrorState] = useState({
    title: "",
    message: "",
    retryable: false,
  });

  const numericId = Number(id);
  const invalidId = !Number.isInteger(numericId) || numericId <= 0;

  const loadMovie = useCallback(async () => {
    if (invalidId) {
      setMovie(null);
      setErrorState({
        title: "ID invalide",
        message: "L'identifiant du film est invalide.",
        retryable: false,
      });
      return;
    }

    if (!hasTmdbCredentials) {
      setMovie(null);
      setErrorState({
        title: "Configuration manquante",
        message:
          "Ajoute VITE_TMDB_API_KEY ou VITE_TMDB_ACCESS_TOKEN dans .env.local.",
        retryable: false,
      });
      return;
    }

    setIsLoading(true);
    setErrorState({ title: "", message: "", retryable: false });

    try {
      const data = await getMovieDetails(numericId);
      setMovie(data);
    } catch (error) {
      const message = error?.message || "Erreur API inconnue.";

      if (message.includes("404")) {
        setErrorState({
          title: "Film introuvable",
          message: "Aucun film n'a ete trouve pour cet identifiant.",
          retryable: false,
        });
      } else {
        setErrorState({
          title: "Erreur API",
          message: "Impossible de charger ce film pour le moment.",
          retryable: true,
        });
      }

      setMovie(null);
    } finally {
      setIsLoading(false);
    }
  }, [invalidId, numericId]);

  useEffect(() => {
    loadMovie();
  }, [loadMovie]);

  function formatDate(value) {
    if (!value) {
      return "Date inconnue";
    }

    return new Intl.DateTimeFormat("fr-FR").format(new Date(value));
  }

  function formatDuration(runtime) {
    if (!runtime) {
      return "Duree inconnue";
    }

    const hours = Math.floor(runtime / 60);
    const minutes = runtime % 60;

    if (!hours) {
      return String(minutes) + " min";
    }

    return String(hours) + "h " + minutes.toString().padStart(2, "0");
  }

  const backdropUrl = movie?.backdrop_path
    ? "https://image.tmdb.org/t/p/original" + movie.backdrop_path
    : "https://placehold.co/1280x720/1a2331/f3f6ff?text=No+Backdrop";

  const posterUrl = movie?.poster_path
    ? IMAGE_BASE_URL + movie.poster_path
    : "https://placehold.co/500x750/1a2331/f3f6ff?text=No+Poster";

  return (
    <main className="app-shell">
      <Link to="/" className="back-link">
        Retour a la liste
      </Link>

      {isLoading && <p className="status-box">Chargement du film...</p>}

      {!isLoading && errorState.title && (
        <section className="status-box" role="alert">
          <h2 className="status-title">{errorState.title}</h2>
          <p className="status-text">{errorState.message}</p>
          {errorState.retryable && (
            <button type="button" className="retry-button" onClick={loadMovie}>
              Reessayer
            </button>
          )}
        </section>
      )}

      {!isLoading && !errorState.title && movie && (
        <article className="movie-detail-page">
          <div className="detail-backdrop-wrap">
            <img
              className="detail-backdrop"
              src={backdropUrl}
              alt={"Backdrop de " + movie.title}
            />
            <div className="detail-backdrop-overlay" />
          </div>

          <div className="detail-layout">
            <img
              className="movie-poster detail-poster"
              src={posterUrl}
              alt={movie.title}
            />

            <section className="detail-content">
              <h1 className="page-title">{movie.title}</h1>
              <p className="page-subtitle">
                {movie.overview || "Synopsis indisponible."}
              </p>

              <div className="detail-meta-grid">
                <p className="detail-meta-item">
                  <span>Note</span>
                  <strong>{movie.vote_average?.toFixed(1) ?? "N/A"}</strong>
                </p>
                <p className="detail-meta-item">
                  <span>Duree</span>
                  <strong>{formatDuration(movie.runtime)}</strong>
                </p>
                <p className="detail-meta-item">
                  <span>Date</span>
                  <strong>{formatDate(movie.release_date)}</strong>
                </p>
              </div>

              <div className="genres-row">
                <h2 className="status-title">Genres</h2>
                <div className="genres-list">
                  {movie.genres?.length ? (
                    movie.genres.map((genre) => (
                      <span key={genre.id} className="genre-chip">
                        {genre.name}
                      </span>
                    ))
                  ) : (
                    <span className="genre-chip">Genres indisponibles</span>
                  )}
                </div>
              </div>
            </section>
          </div>
        </article>
      )}
    </main>
  );
}

export default MovieDetailsPage;
