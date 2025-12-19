interface PaginationProps {
  currentPage?: number;
  totalPages?: number;
}

const Pagination = ({ currentPage = 4, totalPages = 21 }: PaginationProps) => {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex items-center justify-center gap-1 mt-12 text-sm">
      <button className="link-primary px-2">{"<<"}</button>
      <button className="link-primary px-2">First</button>
      {pages.slice(0, 21).map((page) => (
        <button
          key={page}
          className={`px-2 ${
            page === currentPage ? "text-primary font-medium" : "text-muted-foreground hover:text-primary"
          } transition-colors`}
        >
          {page}
        </button>
      ))}
      <button className="link-primary px-2">Last</button>
      <button className="link-primary px-2">{">>"}</button>
    </div>
  );
};

export default Pagination;
