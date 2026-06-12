import React, { useState } from 'react';
import { Search, MapPin } from 'lucide-react';

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="glass flex-row animate-fade-in" style={{ padding: '0.75rem 1.5rem', width: '100%' }}>
      <Search className="text-secondary" size={20} />
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search for a city..."
        style={{
          background: 'none',
          border: 'none',
          color: 'white',
          fontSize: '1.1rem',
          width: '100%',
          outline: 'none',
          padding: '0.5rem'
        }}
      />
      <button 
        type="submit"
        style={{
          background: 'rgba(255, 255, 255, 0.1)',
          border: 'none',
          color: 'white',
          padding: '0.5rem 1rem',
          borderRadius: '12px',
          cursor: 'pointer',
          fontWeight: '600',
          transition: 'background 0.2s'
        }}
        onMouseEnter={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.2)'}
        onMouseLeave={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.1)'}
      >
        Search
      </button>
    </form>
  );
};

export default SearchBar;
