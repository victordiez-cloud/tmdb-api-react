function SearchBar({ query, onQueryChange }) {
  return (
    <form className="search-form" onSubmit={(event) => event.preventDefault()}>
      <label htmlFor="movie-search" className="sr-only">
        Rechercher un film
      </label>
      <input
        id="movie-search"
        className="search-input"
        type="search"
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
        placeholder="Rechercher un film..."
      />
      <button className="search-button" type="submit">
        Rechercher
      </button>
    </form>
  );
}

export default SearchBar;
