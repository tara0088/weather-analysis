import { useState } from 'react';
import Header from './components/Header';
import SearchForm from './components/SearchForm';
import Results from './components/Results';
import { fetchWeather } from './api/weather';
import './App.css';

function App() {
  const [data, setData] = useState(null);
  const [type, setType] = useState('current');
  const [error, setError] = useState(null);

  const handleSearch = async ({ query, type, date }) => {
    setError(null);
    setType(type);
    try {
      const result = await fetchWeather({ query, type, date });
      setData(result);
    } catch (e) {
      setError(e.message);
      setData(null);
    }
  };

  return (
    <div className="app-container">
      <Header />
      <SearchForm onSearch={handleSearch} />
      {error && <div className="error">{error}</div>}
      <Results data={data} type={type} />
    </div>
  );
}

export default App;
