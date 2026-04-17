function LoadingGrid() {
  return (
    <section className="movie-grid" aria-label="Chargement des films">
      {Array.from({ length: 10 }).map((_, index) => (
        <article
          key={index}
          className="movie-card skeleton-card"
          aria-hidden="true"
        >
          <div className="movie-poster skeleton-block" />
          <div className="movie-content">
            <div className="skeleton-line skeleton-line-title" />
            <div className="skeleton-line" />
          </div>
        </article>
      ))}
    </section>
  );
}

export default LoadingGrid;
