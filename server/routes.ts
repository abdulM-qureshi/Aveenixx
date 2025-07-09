import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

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

  const httpServer = createServer(app);

  return httpServer;
}
