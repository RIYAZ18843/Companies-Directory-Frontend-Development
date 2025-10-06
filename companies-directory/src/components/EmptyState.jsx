const EmptyState = () => {
  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-8 text-center border border-blue-200">
      <svg className="mx-auto h-16 w-16 text-blue-400 mb-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
      </svg>
      <h3 className="text-xl font-semibold text-gray-900 mb-3">No Companies Found</h3>
      <p className="text-gray-500 text-lg">Try adjusting your search or filters to discover amazing companies!</p>
    </div>
  );
};

export default EmptyState;