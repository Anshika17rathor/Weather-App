import axios from 'axios';

const API_KEY = process.env.REACT_APP_WEATHER_API_KEY ||
    '29fc268406ed1f7691255bfdbe6d68f1';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

const weatherAPI = axios.create({
    baseURL: BASE_URL,
    timeout: 10000,
});

export const getWeatherByCity = async(city) => {
    // Demo mode - replace with real API when you have valid key
    const demoWeather = {
        name: city.charAt(0).toUpperCase() + city.slice(1),
        main: {
            temp: Math.floor(Math.random() * 20) + 15,
            feels_like: Math.floor(Math.random() * 20) + 17,
            humidity: Math.floor(Math.random() * 40) + 50,
            pressure: Math.floor(Math.random() * 50) + 1000
        },
        weather: [{
            main: ['Clear', 'Clouds', 'Rain'][Math.floor(Math.random() * 3)],
            description: ['clear sky', 'few clouds', 'light rain'][Math.floor(Math.random() * 3)]
        }],
        wind: { speed: Math.floor(Math.random() * 10) + 2 },
        visibility: 10000
    };

    await new Promise(resolve => setTimeout(resolve, 1000));
    return demoWeather;

    /* Real API call - uncomment when you have valid key:
    try {
      const response = await weatherAPI.get('/weather', {
        params: {
          q: city,
          appid: API_KEY,
          units: 'metric'
        }
      });
      return response.data;
    } catch (error) {
      if (error.response?.status === 401) {
        throw new Error('Invalid API key. Get one from openweathermap.org');
      }
      if (error.response?.status === 404) {
        throw new Error('City not found');
      }
      throw new Error('Failed to fetch weather data');
    }
    */
};

export const getForecastByCity = async(city) => {
    try {
        const response = await weatherAPI.get('/forecast', {
            params: {
                q: city,
                appid: API_KEY,
                units: 'metric',
                cnt: 5
            }
        });
        return response.data;
    } catch (error) {
        throw new Error('Failed to fetch forecast data');
    }
};