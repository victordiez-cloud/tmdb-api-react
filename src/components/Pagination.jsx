function Pagination({ currentPage, totalPages, onPageChange }) {
  const canGoPrev = currentPage > 1;
  const canGoNext = currentPage < totalPages;

  return (
    <div className="pagination">
      <button
        type="button"
        className="pagination-button"
        disabled={!canGoPrev}
        onClick={() => onPageChange(currentPage - 1)}
      >
        Precedent
      </button>

      <span className="pagination-info">
        Page {currentPage} sur {totalPages}
      </span>

      <button
        type="button"
        className="pagination-button"
        disabled={!canGoNext}
        onClick={() => onPageChange(currentPage + 1)}
      >
        Suivant
      </button>
    </div>
  );
}

export default Pagination;
