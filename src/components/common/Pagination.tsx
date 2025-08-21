import LeftArrowCircle from "@/svg/LeftArrowCircle";
import RightArrowIcon from "@/svg/RightArrowIcon";
import React from "react";
interface PaginationProps {
  totalItems: number;
  itemsPerPage: number;
  currentPage: number;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({
  totalItems,
  itemsPerPage,
  currentPage,
  onPageChange,
}) => {
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const handlePageClick = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      onPageChange(page);
    }
  };

  if (totalPages <= 1) return null;

  const renderPages = () => {
    const pages: (number | string)[] = [];
    if (totalPages > 1) {
      pages.push(1); // Always include the first page
      let lowerBound = Math.max(2, currentPage - 2);
      let upperBound = Math.min(totalPages - 1, currentPage + 2);

      if (lowerBound > 2) pages.push("..."); // Ellipsis after the first page

      for (let i = lowerBound; i <= upperBound; i++) {
        pages.push(i);
      }

      if (upperBound < totalPages - 1) pages.push("..."); // Ellipsis before the last page

      pages.push(totalPages); // Always include the last page
    }
    return pages;
  };

  return (
    <div className="pagination-wrapper">
      <div className="rock-pagination d-flex justify-content-md-end">
        <nav>
          <ul>
            <li>
              <button
                onClick={() => handlePageClick(currentPage - 1)}
                disabled={currentPage === 1}
              >
                <LeftArrowCircle />
              </button>
            </li>
            {renderPages().map((page, index) =>
              typeof page === "number" ? (
                <li key={index}>
                  <button
                    onClick={() => handlePageClick(page)}
                    className={`pagination-button ${
                      page === currentPage ? "active" : ""
                    }`}
                  >
                    {page}
                  </button>
                </li>
              ) : (
                <li key={index} className="pagination-ellipsis">
                  <span>{page}</span>
                </li>
              )
            )}
            <li>
              <button
                onClick={() => handlePageClick(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                <RightArrowIcon />
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
};

export default Pagination;
