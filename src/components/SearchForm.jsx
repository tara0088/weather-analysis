import React, { useState } from 'react';
import './SearchForm.css';

const types = ['current', 'forecast', 'historical', 'marine', 'location'];

const SearchForm = ({ onSearch }) => {
  const [query, setQuery] = useState('');
  const [type, setType] = useState('current');
  const [date, setDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch({ query, type, date });
  };

  return (
    <form className="search-form glass" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="City or coordinate"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        required
      />
      <select value={type} onChange={(e) => setType(e.target.value)}>
        {types.map((t) => (
          <option key={t} value={t}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </option>
        ))}
      </select>
      {/* show date picker only for historical */}
      {type === 'historical' && (
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />
      )}
      <button type="submit">Search</button>
    </form>
  );
};

export default SearchForm;
