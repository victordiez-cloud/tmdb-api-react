function EmptyState({ message = "Aucun film disponible." }) {
  return <p className="status-box">{message}</p>;
}

export default EmptyState;
