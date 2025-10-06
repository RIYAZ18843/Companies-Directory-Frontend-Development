const CardLayout = ({ paginatedCompanies }) => {
  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg mb-6 p-6 border border-blue-100">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {paginatedCompanies.map((company) => (
          <div key={company.id} className="bg-gradient-to-br from-white to-blue-50 rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 border border-indigo-200 hover:border-indigo-300">
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {company.name}
              </h3>
              <p className="text-sm text-gray-600 mb-2"><span className="font-semibold text-gray-800">Location:</span> {company.location}</p>
              <p className="text-sm text-gray-600 mb-2">
                <span className="font-semibold text-gray-800">Industry:</span>{' '}
                <span className="inline-flex px-3 py-1 text-xs font-semibold rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-sm">
                  {company.industry}
                </span>
              </p>
              <p className="text-sm text-gray-600 mb-2"><span className="font-semibold text-gray-800">Employees:</span> {company.employees.toLocaleString()}</p>
              <p className="text-sm text-gray-600"><span className="font-semibold text-gray-800">Founded:</span> {company.foundedYear}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CardLayout;