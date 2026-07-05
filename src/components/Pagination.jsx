const Pagination = ({ current, setCurrent }) => {
  const totalPages = 17;

  const getPages = () => {
    const pages = [];

    
    pages.push(0);

    
    if (current > 3) {
      pages.push("left-dots");
    }

   
    const start = Math.max(1, current - 1);
    const end = Math.min(totalPages - 2, current + 1);

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    
    if (current < totalPages - 4) {
      pages.push("right-dots");
    }

    
    if (totalPages > 1) {
      pages.push(totalPages - 1);
    }

    return pages;
  };

  return (
    <div className="pagination">

      <button
        disabled={current === 0}
        onClick={() => setCurrent(current - 1)}
      >
        Prev
      </button>

      {getPages().map((page, index) => {

        if (page === "left-dots" || page === "right-dots") {
          return (
            <span
              key={index}
              className="dots"
            >
              ...
            </span>
          );
        }

        return (
          <button
            key={page}
            className={current === page ? "active" : ""}
            onClick={() => setCurrent(page)}
          >
            {page + 1}
          </button>
        );

      })}

      <button
        disabled={current === totalPages - 1}
        onClick={() => setCurrent(current + 1)}
      >
        Next
      </button>

    </div>
  );
};

export default Pagination;