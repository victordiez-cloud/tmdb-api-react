function ErrorState({ message, onRetry }) {
  return (
    <section className="status-box" role="alert">
      <h2 className="status-title">Impossible de charger les films</h2>
      <p className="status-text">{message}</p>
      <button type="button" className="retry-button" onClick={onRetry}>
        Reessayer
      </button>
    </section>
  );
}

export default ErrorState;
