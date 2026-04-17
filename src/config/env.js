export const API_BASE_URL = "https://api.themoviedb.org/3";
export const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY ?? "";
export const TMDB_ACCESS_TOKEN = import.meta.env.VITE_TMDB_ACCESS_TOKEN ?? "";
export const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

export const hasTmdbCredentials = Boolean(TMDB_API_KEY || TMDB_ACCESS_TOKEN);
