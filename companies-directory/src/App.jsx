import { useState, useEffect, useMemo } from 'react';
import Filters from './components/Filters';
import TableLayout from './components/TableLayout';
import CardLayout from './components/CardLayout';
import Pagination from './components/Pagination';
import Loading from './components/Loading';
import Error from './components/Error';
import EmptyState from './components/EmptyState';

function App() {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');
  const [layout, setLayout] = useState('table');
  const itemsPerPage = 6;

  useEffect(() => {
    fetch('/companies.json')
      .then(response => {
        if (!response.ok) throw new Error('Failed to fetch data');
        return response.json();
      })
      .then(data => {
        setCompanies(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Dynamic options
  const uniqueLocations = useMemo(() => [...new Set(companies.map(c => c.location))].sort(), [companies]);
  const uniqueIndustries = useMemo(() => [...new Set(companies.map(c => c.industry))].sort(), [companies]);

  // Filtered & sorted
  const sortedAndFiltered = useMemo(() => {
    let result = [...companies].filter(company => 
      company.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (!selectedLocation || company.location === selectedLocation) &&
      (!selectedIndustry || company.industry === selectedIndustry)
    );

    result.sort((a, b) => {
      let aVal = a[sortBy];
      let bVal = b[sortBy];
      if (sortBy === 'employees' || sortBy === 'foundedYear') {
        aVal = parseInt(aVal);
        bVal = parseInt(bVal);
      } else {
        aVal = aVal.toLowerCase();
        bVal = bVal.toLowerCase();
      }
      if (aVal < bVal) return sortOrder === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    return result;
  }, [companies, searchTerm, selectedLocation, selectedIndustry, sortBy, sortOrder]);

  // Pagination
  const totalPages = Math.ceil(sortedAndFiltered.length / itemsPerPage);
  const paginatedCompanies = sortedAndFiltered.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  useEffect(() => setCurrentPage(1), [searchTerm, selectedLocation, selectedIndustry, sortBy, sortOrder]);

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedLocation('');
    setSelectedIndustry('');
  };

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return <Error error={error} />;
  }

  const emptyStateComponent = <EmptyState />;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-100 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-8 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Companies Directory
        </h1>
        
        <Filters
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          selectedLocation={selectedLocation}
          setSelectedLocation={setSelectedLocation}
          selectedIndustry={selectedIndustry}
          setSelectedIndustry={setSelectedIndustry}
          uniqueLocations={uniqueLocations}
          uniqueIndustries={uniqueIndustries}
          clearFilters={clearFilters}
          layout={layout}
          setLayout={setLayout}
        />

        {/* Results */}
        {paginatedCompanies.length === 0 ? (
          emptyStateComponent
        ) : layout === 'table' ? (
          <TableLayout
            paginatedCompanies={paginatedCompanies}
            handleSort={handleSort}
            sortBy={sortBy}
            sortOrder={sortOrder}
          />
        ) : (
          <CardLayout paginatedCompanies={paginatedCompanies} />
        )}

        {totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            totalPages={totalPages}
            sortedAndFilteredLength={sortedAndFiltered.length}
            itemsPerPage={itemsPerPage}
          />
        )}
      </div>
    </div>
  );
}

export default App;