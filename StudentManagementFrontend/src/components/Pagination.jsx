import React from 'react';

const Pagination = ({
  currentPage = 0,
  totalPages = 0,
  pageSize = 5,
  totalElements = 0,
  onPageChange,
  onPageSizeChange,
}) => {
  if (totalPages <= 0) return null;

  // Calculate item range
  const startItem = totalElements === 0 ? 0 : currentPage * pageSize + 1;
  const endItem = Math.min((currentPage + 1) * pageSize, totalElements);

  // Generate page numbers array (with simple smart window)
  const getPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;

    let start = Math.max(0, currentPage - Math.floor(maxVisiblePages / 2));
    let end = Math.min(totalPages - 1, start + maxVisiblePages - 1);

    if (end - start + 1 < maxVisiblePages) {
      start = Math.max(0, end - maxVisiblePages + 1);
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    return pages;
  };

  const pageNumbers = getPageNumbers();

  return (
    <div className="d-flex flex-column flex-md-row align-items-center justify-content-between gap-3 mt-4 px-2">
      {/* Items counter and Page Size selector */}
      <div className="d-flex align-items-center gap-3 text-secondary small">
        <span>
          Showing <strong>{startItem}</strong> - <strong>{endItem}</strong> of <strong>{totalElements}</strong> students
        </span>

        {onPageSizeChange && (
          <div className="d-flex align-items-center gap-2 ms-md-2">
            <label htmlFor="pageSizeSelect" className="text-muted text-nowrap">Per page:</label>
            <select
              id="pageSizeSelect"
              className="form-select form-select-sm py-1 px-2"
              value={pageSize}
              onChange={(e) => onPageSizeChange(Number(e.target.value))}
              style={{ width: 'auto' }}
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={50}>50</option>
            </select>
          </div>
        )}
      </div>

      {/* Pagination controls */}
      <nav aria-label="Student table navigation">
        <ul className="pagination pagination-sm mb-0">
          {/* First Page Button */}
          <li className={`page-item ${currentPage === 0 ? 'disabled' : ''}`}>
            <button
              className="page-item-btn page-link"
              onClick={() => onPageChange(0)}
              disabled={currentPage === 0}
              aria-label="First page"
            >
              <i className="bi bi-chevron-double-left"></i>
            </button>
          </li>

          {/* Previous Page Button */}
          <li className={`page-item ${currentPage === 0 ? 'disabled' : ''}`}>
            <button
              className="page-item-btn page-link"
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage === 0}
              aria-label="Previous page"
            >
              <i className="bi bi-chevron-left"></i>
            </button>
          </li>

          {/* Ellipsis before if needed */}
          {pageNumbers[0] > 0 && (
            <li className="page-item disabled">
              <span className="page-link">...</span>
            </li>
          )}

          {/* Page Numbers */}
          {pageNumbers.map((pageIndex) => (
            <li
              key={pageIndex}
              className={`page-item ${currentPage === pageIndex ? 'active' : ''}`}
            >
              <button
                className="page-item-btn page-link"
                onClick={() => onPageChange(pageIndex)}
              >
                {pageIndex + 1}
              </button>
            </li>
          ))}

          {/* Ellipsis after if needed */}
          {pageNumbers[pageNumbers.length - 1] < totalPages - 1 && (
            <li className="page-item disabled">
              <span className="page-link">...</span>
            </li>
          )}

          {/* Next Page Button */}
          <li className={`page-item ${currentPage >= totalPages - 1 ? 'disabled' : ''}`}>
            <button
              className="page-item-btn page-link"
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage >= totalPages - 1}
              aria-label="Next page"
            >
              <i className="bi bi-chevron-right"></i>
            </button>
          </li>

          {/* Last Page Button */}
          <li className={`page-item ${currentPage >= totalPages - 1 ? 'disabled' : ''}`}>
            <button
              className="page-item-btn page-link"
              onClick={() => onPageChange(totalPages - 1)}
              disabled={currentPage >= totalPages - 1}
              aria-label="Last page"
            >
              <i className="bi bi-chevron-double-right"></i>
            </button>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Pagination;
