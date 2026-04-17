import { useCallback, useEffect, useRef, useState } from "react";
import Header from "../components/Header";
import MovieGrid from "../components/MovieGrid";
import { hasTmdbCredentials } from "../config/env";
import { getDiscoverMovies, searchMovies } from "../services/tmdbService";
import ErrorState from "../components/ErrorState";
import LoadingGrid from "../components/LoadingGrid";
import Pagination from "../components/Pagination";

function HomePage() {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [query, setQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const requestIdRef = useRef(0);

  const loadMovies = useCallback(async (searchTerm = "", page = 1) => {
    if (!hasTmdbCredentials) {
      return;
    }

    const currentRequestId = ++requestIdRef.current;

    setIsLoading(true);
    setErrorMessage("");

    try {
      const data = searchTerm
        ? await searchMovies({ query: searchTerm, page })
        : await getDiscoverMovies({ page });

      // Ignore les reponses des anciennes requetes si l'utilisateur a deja retape.
      if (currentRequestId !== requestIdRef.current) {
        return;
      }

      setMovies(data.results ?? []);
      setTotalPages(data.total_pages ?? 1);
      setCurrentPage(page);

      // Remonter en haut de la page apres changement de page.
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      if (currentRequestId !== requestIdRef.current) {
        return;
      }

      setErrorMessage(error.message || "Erreur lors du chargement des films.");
      setMovies([]);
    } finally {
      if (currentRequestId === requestIdRef.current) {
        setIsLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    if (!hasTmdbCredentials) {
      return;
    }

    const timer = setTimeout(() => {
      setCurrentPage(1);
      loadMovies(query.trim(), 1);
    }, 400);

    return () => clearTimeout(timer);
  }, [query, loadMovies]);

  const handlePageChange = (newPage) => {
    loadMovies(query.trim(), newPage);
  };

  const emptyMessage = query.trim()
    ? `Aucun resultat pour "${query.trim()}".`
    : "Aucun film a afficher.";

  return (
    <main className="app-shell">
      <Header query={query} onQueryChange={setQuery} />

      <h1 className="page-title">Mini Netflix</h1>
      <p className="page-subtitle">Films populaires depuis TMDB.</p>

      {hasTmdbCredentials && isLoading && <LoadingGrid />}

      {hasTmdbCredentials && !isLoading && errorMessage && (
        <ErrorState
          message={errorMessage}
          onRetry={() => loadMovies(query.trim())}
        />
      )}

      {hasTmdbCredentials && !isLoading && !errorMessage && (
        <>
          <MovieGrid movies={movies} emptyMessage={emptyMessage} />
          {movies.length > 0 && totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          )}
        </>
      )}
    </main>
  );
}

export default HomePage;
