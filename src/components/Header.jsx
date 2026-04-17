import SearchBar from "./SearchBar";

function Header({ query, onQueryChange }) {
  return (
    <header className="app-header">
      <p className="app-logo">
        TMDB <span>MiniFlix</span>
      </p>
      <SearchBar query={query} onQueryChange={onQueryChange} />
    </header>
  );
}

export default Header;
