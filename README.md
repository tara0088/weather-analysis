# Weather SaaS (Glassmorphic React App)

A realistic weather SaaS prototype built with React and Vite. It uses the **Weatherstack** API to retrieve current, forecast, historical, marine, and location data. The interface follows a glass‑morphic design language and includes search and filter capabilities to enhance the user experience.

## Features

- 🔍 Search for a city or coordinates
- 📅 Filter by data type: current, forecast, historical, marine, location
- 🕒 Choose a date when requesting historical data
- 🌊 Marine weather support
- 🗺️ Location details endpoint
- 🧊 Glass‑morphic UI with blurred, translucent panels
- 🚫 Custom colors, avoiding AI-proposed defaults for realism

## Getting Started

1. **Install dependencies**
   `ash
   cd weather-app
   npm install
   `

2. **Set API key**
   Create a .env file in the project root (already included) with the following content:
   `env
   VITE_WEATHERSTACK_KEY=46621423372418944d9b37a43dd18d57
   `

3. **Run development server**
   `ash
   npm run dev
   `

4. Visit http://localhost:5173 in your browser to interact with the app.

## Usage

- Enter a location in the search box.
- Select the type of weather data you want (current, forecast, etc.).
- If historical data is selected, pick a date.
- Click **Search** to see results in a glass‑morphic panel.

## Notes

- This project is a frontend prototype; in a production SaaS environment, API keys would be stored securely on the server.
- The Weatherstack documentation is available at [their API docs](https://docs.apilayer.com/weatherstack/docs/apidocumentationutm_source=WeatherstackHomePage&utm_medium=Referral).

Enjoy exploring the weather! ☁️☀️
