import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { registerEcommerceRoutes } from "./ecommerce-routes";
import { registerCheckoutRoutes } from "./checkout-routes";

export async function registerRoutes(app: Express): Promise<Server> {
  // Location API endpoint
  app.get('/api/location', async (req, res) => {
    try {
      const apiKey = process.env.IPGEOLOCATION_API_KEY;
      if (!apiKey) {
        return res.json({ location: 'Your Location' });
      }

      // Always use auto-detection for simplicity and reliability
      const apiUrl = `https://api.ipgeolocation.io/ipgeo?apiKey=${apiKey}`;
      
      const response = await fetch(apiUrl);
      
      if (!response.ok) {
        throw new Error(`Failed to fetch location: ${response.status}`);
      }
      
      const data = await response.json();
      
      // Return city and country/state
      let location = 'Your Location';
      if (data.city && data.country_name) {
        location = data.state_prov ? 
          `${data.city}, ${data.state_prov}` : 
          `${data.city}, ${data.country_name}`;
      }
      
      res.json({ location });
    } catch (error) {
      console.error('Error getting location:', error);
      res.json({ location: 'Your Location' });
    }
  });

  // Weather endpoint - gets weather data for location
  app.get('/api/weather', async (req, res) => {
    try {
      const apiKey = process.env.IPGEOLOCATION_API_KEY;
      
      if (!apiKey) {
        return res.json({ 
          location: 'Your Location',
          temperature: null,
          description: null,
          icon: null
        });
      }

      // Get location data first
      const locationResponse = await fetch(`https://api.ipgeolocation.io/ipgeo?apiKey=${apiKey}`);
      
      if (!locationResponse.ok) {
        throw new Error(`Failed to fetch location: ${locationResponse.status}`);
      }
      
      const locationData = await locationResponse.json();
      
      // Get coordinates
      const latitude = locationData.latitude;
      const longitude = locationData.longitude;
      
      if (!latitude || !longitude) {
        throw new Error('No coordinates available');
      }

      // Get weather data from Open-Meteo API (free, no API key required)
      const weatherResponse = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&temperature_unit=celsius&timezone=auto`
      );
      
      if (!weatherResponse.ok) {
        throw new Error(`Failed to fetch weather: ${weatherResponse.status}`);
      }
      
      const weatherData = await weatherResponse.json();
      const currentWeather = weatherData.current_weather;
      
      // Map weather codes to descriptions and icons
      const getWeatherInfo = (code) => {
        const weatherCodes = {
          0: { description: 'Clear sky', icon: '☀️' },
          1: { description: 'Mainly clear', icon: '🌤️' },
          2: { description: 'Partly cloudy', icon: '⛅' },
          3: { description: 'Overcast', icon: '☁️' },
          45: { description: 'Fog', icon: '🌫️' },
          48: { description: 'Depositing rime fog', icon: '🌫️' },
          51: { description: 'Light drizzle', icon: '🌦️' },
          53: { description: 'Moderate drizzle', icon: '🌦️' },
          55: { description: 'Dense drizzle', icon: '🌦️' },
          61: { description: 'Slight rain', icon: '🌧️' },
          63: { description: 'Moderate rain', icon: '🌧️' },
          65: { description: 'Heavy rain', icon: '🌧️' },
          71: { description: 'Slight snow', icon: '🌨️' },
          73: { description: 'Moderate snow', icon: '🌨️' },
          75: { description: 'Heavy snow', icon: '🌨️' },
          77: { description: 'Snow grains', icon: '🌨️' },
          80: { description: 'Slight rain showers', icon: '🌦️' },
          81: { description: 'Moderate rain showers', icon: '🌦️' },
          82: { description: 'Violent rain showers', icon: '🌦️' },
          85: { description: 'Slight snow showers', icon: '🌨️' },
          86: { description: 'Heavy snow showers', icon: '🌨️' },
          95: { description: 'Thunderstorm', icon: '⛈️' },
          96: { description: 'Thunderstorm with hail', icon: '⛈️' },
          99: { description: 'Thunderstorm with heavy hail', icon: '⛈️' }
        };
        
        return weatherCodes[code] || { description: 'Unknown', icon: '🌡️' };
      };
      
      const weatherInfo = getWeatherInfo(currentWeather.weathercode);
      
      // Format location
      let location = 'Your Location';
      if (locationData.city && locationData.country_name) {
        location = locationData.state_prov ? 
          `${locationData.city}, ${locationData.state_prov}` : 
          `${locationData.city}, ${locationData.country_name}`;
      }
      
      res.json({
        location,
        temperature: Math.round(currentWeather.temperature),
        description: weatherInfo.description,
        icon: weatherInfo.icon
      });
      
    } catch (error) {
      console.error('Error getting weather:', error);
      res.json({ 
        location: 'Your Location',
        temperature: null,
        description: null,
        icon: null
      });
    }
  });

  // Products API for product detail pages
  app.get('/api/products/:id', async (req, res) => {
    try {
      const { id } = req.params;
      const product = await storage.getProduct(parseInt(id));
      
      if (!product) {
        return res.status(404).json({ error: 'Product not found' });
      }
      
      res.json(product);
    } catch (error) {
      console.error('Error fetching product:', error);
      res.status(500).json({ error: 'Failed to fetch product' });
    }
  });

  // Register checkout routes first (includes public order endpoint)
  registerCheckoutRoutes(app);
  
  // Register e-commerce routes (includes authenticated order endpoint)
  registerEcommerceRoutes(app);

  const httpServer = createServer(app);

  return httpServer;
}
