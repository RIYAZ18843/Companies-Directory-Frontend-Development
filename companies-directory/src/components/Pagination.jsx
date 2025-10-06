const Pagination = ({ currentPage, setCurrentPage, totalPages, sortedAndFilteredLength, itemsPerPage }) => {
  return (
    <nav className="flex items-center justify-between border-t border-blue-200 bg-white/80 backdrop-blur-sm px-4 py-4 sm:px-6 rounded-b-xl shadow-lg border border-indigo-200">
      <div className="flex flex-1 justify-between sm:hidden">
        <button
          onClick={() => setCurrentPage(Math.max(currentPage - 1, 1))}
          disabled={currentPage === 1}
          className="relative inline-flex items-center px-4 py-2 border border-blue-300 text-sm font-semibold rounded-xl text-blue-700 bg-blue-50 hover:bg-blue-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Previous
        </button>
        <button
          onClick={() => setCurrentPage(Math.min(currentPage + 1, totalPages))}
          disabled={currentPage === totalPages}
          className="relative ml-3 inline-flex items-center px-4 py-2 border border-blue-300 text-sm font-semibold rounded-xl text-blue-700 bg-blue-50 hover:bg-blue-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Next
        </button>
      </div>
      <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-gray-700">
            Showing <span className="font-semibold text-blue-600">{(currentPage - 1) * itemsPerPage + 1}</span> to{' '}
            <span className="font-semibold text-blue-600">{Math.min(currentPage * itemsPerPage, sortedAndFilteredLength)}</span> of{' '}
            <span className="font-semibold text-blue-600">{sortedAndFilteredLength}</span> results
          </p>
        </div>
        <div>
          <nav className="isolate z-0 inline-flex rounded-xl shadow-sm -space-x-px bg-blue-50 p-1" aria-label="Pagination">
            <button
              onClick={() => setCurrentPage(Math.max(currentPage - 1, 1))}
              disabled={currentPage === 1}
              className="relative inline-flex items-center px-3 py-2 rounded-lg border border-blue-300 bg-white text-sm font-semibold text-blue-500 hover:bg-blue-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <span className="sr-only">Previous</span>
              <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`relative inline-flex items-center px-4 py-2 border text-sm font-semibold ${
                  currentPage === page
                    ? 'bg-gradient-to-r from-blue-500 to-indigo-500 border-transparent text-white shadow-lg'
                    : 'border-blue-300 bg-white text-blue-500 hover:bg-blue-50 hover:shadow-md'
                } rounded-lg transition-all duration-300`}
              >
                {page}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage(Math.min(currentPage + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="relative inline-flex items-center px-3 py-2 rounded-lg border border-blue-300 bg-white text-sm font-semibold text-blue-500 hover:bg-blue-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <span className="sr-only">Next</span>
              <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
            </button>
          </nav>
        </div>
      </div>
    </nav>
  );
};

export default Pagination;