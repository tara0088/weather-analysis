const BASE_URL = 'http://api.weatherstack.com';
const ACCESS_KEY = import.meta.env.VITE_WEATHERSTACK_KEY;

// builds URL depending on requested type
export async function fetchWeather({ query, type, date }) {
  let path;
  switch (type) {
    case 'current':
      path = '/current';
      break;
    case 'forecast':
      path = '/forecast';
      break;
    case 'historical':
      path = '/historical';
      break;
    case 'marine':
      path = '/marine';
      break;
    case 'location':
      path = '/location';
      break;
    default:
      path = '/current';
  }

  const params = new URLSearchParams({ access_key: ACCESS_KEY });
  if (query) params.append('query', query);
  if (type === 'historical' && date) {
    params.append('historical_date', date);
  }

  const url = `${BASE_URL}${path}?${params.toString()}`;
  const resp = await fetch(url);
  if (!resp.ok) {
    throw new Error(`API error: ${resp.status}`);
  }
  return resp.json();
}
