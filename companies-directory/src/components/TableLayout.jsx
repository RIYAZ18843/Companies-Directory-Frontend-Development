const TableLayout = ({ paginatedCompanies, handleSort, sortBy, sortOrder }) => {
  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg overflow-hidden mb-6 border border-indigo-200">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-blue-100 block md:table">
          <thead className="bg-gradient-to-r from-blue-50 to-indigo-50 block md:table-header-group">
            <tr className="border-b border-blue-200 block md:table-row md:border-none">
              <th 
                onClick={() => handleSort('name')}
                className="px-6 py-4 text-left text-sm font-semibold text-blue-700 uppercase tracking-wider cursor-pointer hover:bg-blue-100 block md:table-cell transition-colors"
              >
                Name {sortBy === 'name' && (sortOrder === 'asc' ? '↑' : '↓')}
              </th>
              <th 
                onClick={() => handleSort('location')}
                className="px-6 py-4 text-left text-sm font-semibold text-blue-700 uppercase tracking-wider cursor-pointer hover:bg-blue-100 block md:table-cell transition-colors"
              >
                Location {sortBy === 'location' && (sortOrder === 'asc' ? '↑' : '↓')}
              </th>
              <th 
                onClick={() => handleSort('industry')}
                className="px-6 py-4 text-left text-sm font-semibold text-blue-700 uppercase tracking-wider cursor-pointer hover:bg-blue-100 block md:table-cell transition-colors"
              >
                Industry {sortBy === 'industry' && (sortOrder === 'asc' ? '↑' : '↓')}
              </th>
              <th 
                onClick={() => handleSort('employees')}
                className="px-6 py-4 text-left text-sm font-semibold text-blue-700 uppercase tracking-wider cursor-pointer hover:bg-blue-100 block md:table-cell transition-colors"
              >
                Employees {sortBy === 'employees' && (sortOrder === 'asc' ? '↑' : '↓')}
              </th>
              <th 
                onClick={() => handleSort('foundedYear')}
                className="px-6 py-4 text-left text-sm font-semibold text-blue-700 uppercase tracking-wider cursor-pointer hover:bg-blue-100 block md:table-cell transition-colors"
              >
                Founded {sortBy === 'foundedYear' && (sortOrder === 'asc' ? '↑' : '↓')}
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-blue-100 block md:table-row-group">
            {paginatedCompanies.map((company) => (
              <tr key={company.id} className="block md:table-row hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 md:hover:bg-transparent border-b border-blue-100 md:border-none p-4 md:p-0 md:border-none transition-all duration-300">
                <td className="px-6 py-4 whitespace-nowrap text-base font-semibold text-gray-900 block md:table-cell">
                  <span className="block md:hidden font-semibold text-blue-700">Name: </span>
                  {company.name}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 block md:table-cell">
                  <span className="block md:hidden font-semibold text-blue-700">Location: </span>
                  {company.location}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 block md:table-cell">
                  <span className="block md:hidden font-semibold text-blue-700">Industry: </span>
                  <span className="inline-flex px-3 py-1 text-xs font-semibold rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-sm">
                    {company.industry}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 block md:table-cell">
                  <span className="block md:hidden font-semibold text-blue-700">Employees: </span>
                  {company.employees.toLocaleString()}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 block md:table-cell">
                  <span className="block md:hidden font-semibold text-blue-700">Founded: </span>
                  {company.foundedYear}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TableLayout;