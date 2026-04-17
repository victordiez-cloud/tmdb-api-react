import { API_BASE_URL, TMDB_ACCESS_TOKEN, TMDB_API_KEY } from "../config/env";

function buildUrl(path, params = {}) {
  const query = new URLSearchParams({
    language: "fr-FR",
    ...params,
  });

  if (TMDB_API_KEY) {
    query.set("api_key", TMDB_API_KEY);
  }

  return `${API_BASE_URL}${path}?${query.toString()}`;
}

export async function request(path, params = {}) {
  if (!TMDB_API_KEY && !TMDB_ACCESS_TOKEN) {
    throw new Error(
      "TMDB credentials missing: add VITE_TMDB_API_KEY or VITE_TMDB_ACCESS_TOKEN in .env.local",
    );
  }

  const headers = { Accept: "application/json" };

  if (TMDB_ACCESS_TOKEN) {
    headers.Authorization = `Bearer ${TMDB_ACCESS_TOKEN}`;
  }

  let response;

  try {
    response = await fetch(buildUrl(path, params), { headers });
  } catch {
    throw new Error("Network error: impossible de contacter TMDB");
  }

  if (!response.ok) {
    throw new Error(`TMDB error ${response.status}`);
  }

  return response.json();
}

export function getDiscoverMovies({ page = 1 } = {}) {
  return request("/discover/movie", { page });
}

export function searchMovies({ query, page = 1 }) {
  if (!query?.trim()) {
    throw new Error("searchMovies: query obligatoire");
  }

  return request("/search/movie", {
    query: query.trim(),
    page,
    include_adult: false,
  });
}

export function getMovieDetails(id) {
  if (!id) {
    throw new Error("getMovieDetails: id obligatoire");
  }

  return request(`/movie/${id}`);
}
