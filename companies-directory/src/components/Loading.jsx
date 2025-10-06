const Loading = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-100 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-8 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Companies Directory
        </h1>
        <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg overflow-hidden border border-indigo-200">
          <div className="p-4 border-b border-blue-200"> {/* Filter header skeleton */}
            <div className="flex flex-col md:flex-row gap-4 animate-pulse">
              <div className="flex-1 h-12 bg-gradient-to-r from-blue-200 to-indigo-200 rounded-xl"></div>
              <div className="h-12 bg-gradient-to-r from-blue-200 to-indigo-200 rounded-xl w-40"></div>
              <div className="h-12 bg-gradient-to-r from-blue-200 to-indigo-200 rounded-xl w-40"></div>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full block md:table">
              <tbody className="block md:table-row-group">
                {[...Array(6)].map((_, i) => (
                  <tr key={i} className="block md:table-row bg-white/80 border-b border-blue-100 md:border-none animate-pulse">
                    <td className="p-4 block md:table-cell">
                      <div className="h-5 bg-gradient-to-r from-blue-200 to-indigo-200 rounded-xl w-3/4"></div>
                    </td>
                    <td className="p-4 block md:table-cell">
                      <div className="h-5 bg-gradient-to-r from-blue-200 to-indigo-200 rounded-xl w-1/2"></div>
                    </td>
                    <td className="p-4 block md:table-cell">
                      <div className="h-5 bg-gradient-to-r from-blue-200 to-indigo-200 rounded-xl w-1/3"></div>
                    </td>
                    <td className="p-4 block md:table-cell">
                      <div className="h-5 bg-gradient-to-r from-blue-200 to-indigo-200 rounded-xl w-1/4"></div>
                    </td>
                    <td className="p-4 block md:table-cell">
                      <div className="h-5 bg-gradient-to-r from-blue-200 to-indigo-200 rounded-xl w-1/5"></div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Loading;