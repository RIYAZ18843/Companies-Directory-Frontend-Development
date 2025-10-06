const Filters = ({
  searchTerm,
  setSearchTerm,
  selectedLocation,
  setSelectedLocation,
  selectedIndustry,
  setSelectedIndustry,
  uniqueLocations,
  uniqueIndustries,
  clearFilters,
  layout,
  setLayout
}) => {
  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg mb-6 overflow-hidden border border-indigo-200">
      <div className="p-4 border-b border-blue-200 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Search with Icon */}
        <div className="relative flex-1 max-w-md">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg className="h-5 w-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            type="text"
            placeholder="Search by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="block w-full pl-10 pr-4 py-3 border border-blue-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-blue-50"
          />
        </div>
        {/* Dropdown Filters and Layout Toggle */}
        <div className="flex gap-3 flex-wrap items-center">
          <select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="px-4 py-3 border border-blue-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-blue-50"
          >
            <option value="">All Locations</option>
            {uniqueLocations.map(loc => <option key={loc} value={loc}>{loc}</option>)}
          </select>
          <select
            value={selectedIndustry}
            onChange={(e) => setSelectedIndustry(e.target.value)}
            className="px-4 py-3 border border-blue-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-blue-50"
          >
            <option value="">All Industries</option>
            {uniqueIndustries.map(ind => <option key={ind} value={ind}>{ind}</option>)}
          </select>
          <button
            onClick={clearFilters}
            className="px-6 py-3 bg-gradient-to-r from-gray-500 to-gray-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300 hover:from-gray-600 hover:to-gray-700"
          >
            Clear
          </button>
          <div className="flex gap-2">
            <button
              onClick={() => setLayout('table')}
              className={`px-4 py-3 text-sm font-semibold rounded-xl transition-all duration-300 ${
                layout === 'table'
                  ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-lg'
                  : 'bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100 hover:shadow-md'
              }`}
            >
              Table
            </button>
            <button
              onClick={() => setLayout('card')}
              className={`px-4 py-3 text-sm font-semibold rounded-xl transition-all duration-300 ${
                layout === 'card'
                  ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-lg'
                  : 'bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100 hover:shadow-md'
              }`}
            >
              Card
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Filters;