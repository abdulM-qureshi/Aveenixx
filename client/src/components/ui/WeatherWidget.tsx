import { useState, useEffect } from 'react';
import { MapPin, Clock, Thermometer } from 'lucide-react';

interface WeatherData {
  location: string;
  temperature: number;
  condition: string;
  date: string;
  time: string;
}

export default function WeatherWidget() {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Format date and time
  const formatDateTime = () => {
    const now = new Date();
    const date = now.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
    const time = now.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
    return { date, time };
  };

  // Get user's location and weather data
  const fetchWeatherData = async () => {
    setLoading(true);
    setError(null);
    
    try {
      // First, get user's location
      const locationResponse = await fetch('https://ipapi.co/json/');
      const locationData = await locationResponse.json();
      
      if (!locationData.city || !locationData.country_name) {
        throw new Error('Unable to determine location');
      }

      // Get weather data from OpenWeatherMap API
      const weatherApiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;
      
      if (!weatherApiKey) {
        // Fallback to mock data if no API key
        const { date, time } = formatDateTime();
        setWeatherData({
          location: `${locationData.city}, ${locationData.country_name}`,
          temperature: 22,
          condition: 'Clear',
          date,
          time
        });
        setLoading(false);
        return;
      }

      const weatherResponse = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${locationData.city}&appid=${weatherApiKey}&units=metric`
      );
      
      if (!weatherResponse.ok) {
        throw new Error('Weather data unavailable');
      }

      const weatherInfo = await weatherResponse.json();
      const { date, time } = formatDateTime();

      setWeatherData({
        location: `${locationData.city}, ${locationData.country_name}`,
        temperature: Math.round(weatherInfo.main.temp),
        condition: weatherInfo.weather[0].main,
        date,
        time
      });
      
    } catch (err) {
      console.error('Error fetching weather data:', err);
      setError('Weather data unavailable');
      
      // Fallback to basic date/time without weather
      const { date, time } = formatDateTime();
      setWeatherData({
        location: 'Your Location',
        temperature: 0,
        condition: '',
        date,
        time
      });
    } finally {
      setLoading(false);
    }
  };

  // Update every minute
  useEffect(() => {
    fetchWeatherData();
    const interval = setInterval(fetchWeatherData, 60000); // Update every minute
    
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
        <Clock className="h-4 w-4" />
        <span>Loading...</span>
      </div>
    );
  }

  if (error && !weatherData) {
    return (
      <div className="flex items-center gap-2 text-sm text-red-600 dark:text-red-400">
        <Clock className="h-4 w-4" />
        <span>{error}</span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-4 text-sm text-gray-700 dark:text-gray-300">
      {/* Date and Time */}
      <div className="flex items-center gap-2">
        <Clock className="h-4 w-4 text-yellow-500" />
        <span className="font-medium">{weatherData?.date}</span>
        <span className="text-gray-500 dark:text-gray-400">•</span>
        <span>{weatherData?.time}</span>
      </div>

      {/* Temperature and Location */}
      {weatherData?.temperature !== 0 && (
        <div className="flex items-center gap-2">
          <Thermometer className="h-4 w-4 text-blue-500" />
          <span className="font-medium">{weatherData?.temperature}°C</span>
          <span className="text-gray-500 dark:text-gray-400">•</span>
          <span className="text-gray-600 dark:text-gray-400">{weatherData?.condition}</span>
        </div>
      )}

      {/* Location */}
      <div className="flex items-center gap-2">
        <MapPin className="h-4 w-4 text-green-500" />
        <span>{weatherData?.location}</span>
      </div>
    </div>
  );
}