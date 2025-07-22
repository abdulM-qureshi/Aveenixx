import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { registerEcommerceRoutes } from "./ecommerce-routes";
import { registerCheckoutRoutes } from "./checkout-routes";
import { registerCompleteEcommerceRoutes } from "./complete-ecommerce-routes";
import { seedInitialData } from "./seed-data";
import { createPaymentIntent, retrievePaymentIntent, confirmPaymentIntent, createRefund, listPaymentIntents } from "./stripe";
import vendorRoutes from "./routes/vendorRoutes";
import userPreferencesRoutes from "./user-preferences-routes";
import communityRoutes from "./routes/communityRoutes";
import creatorEconomyRoutes from "./routes/creatorEconomyRoutes";
import rewardsRoutes from "./routes/rewardsRoutes";
import notificationsRoutes from "./routes/notificationsRoutes";
import { WooCommerceService } from "./services/woocommerce";

export async function registerRoutes(app: Express): Promise<Server> {
  // Initialize database with sample data
  app.post('/api/seed-data', async (req, res) => {
    try {
      await seedInitialData();
      res.json({ message: 'Database seeded successfully' });
    } catch (error) {
      console.error('Error seeding database:', error);
      res.status(500).json({ error: 'Failed to seed database' });
    }
  });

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
      const product = await storage.getProduct(id); // Fixed: removed parseInt() since product IDs are strings
      
      if (!product) {
        return res.status(404).json({ error: 'Product not found' });
      }
      
      // Get reviews for this product (skip for now due to schema mismatch)
      // const reviews = await storage.getReviews(id);
      const reviews = []; // Temporary fix until schema is updated
      
      res.json({ ...product, reviews });
    } catch (error) {
      console.error('Error fetching product:', error);
      res.status(500).json({ error: 'Failed to fetch product' });
    }
  });

  // Stripe Payment Routes
  app.post('/api/create-payment-intent', async (req, res) => {
    try {
      const { amount, currency = 'usd', customerEmail, orderId, metadata } = req.body;
      
      if (!amount || amount <= 0) {
        return res.status(400).json({ error: 'Valid amount is required' });
      }

      const result = await createPaymentIntent({
        amount: Math.round(amount * 100), // Convert to cents
        currency,
        customerEmail,
        orderId,
        metadata
      });

      res.json(result);
    } catch (error) {
      console.error('Error creating payment intent:', error);
      res.status(500).json({ error: 'Failed to create payment intent' });
    }
  });

  app.get('/api/payment-intent/:id', async (req, res) => {
    try {
      const { id } = req.params;
      const paymentIntent = await retrievePaymentIntent(id);
      res.json(paymentIntent);
    } catch (error) {
      console.error('Error retrieving payment intent:', error);
      res.status(500).json({ error: 'Failed to retrieve payment intent' });
    }
  });

  app.post('/api/confirm-payment/:id', async (req, res) => {
    try {
      const { id } = req.params;
      const result = await confirmPaymentIntent(id);
      res.json(result);
    } catch (error) {
      console.error('Error confirming payment:', error);
      res.status(500).json({ error: 'Failed to confirm payment' });
    }
  });

  app.post('/api/refund-payment/:id', async (req, res) => {
    try {
      const { id } = req.params;
      const { amount } = req.body;
      const result = await createRefund(id, amount);
      res.json(result);
    } catch (error) {
      console.error('Error creating refund:', error);
      res.status(500).json({ error: 'Failed to create refund' });
    }
  });

  app.get('/api/payment-intents', async (req, res) => {
    try {
      const { limit = 10 } = req.query;
      const paymentIntents = await listPaymentIntents(Number(limit));
      res.json(paymentIntents);
    } catch (error) {
      console.error('Error listing payment intents:', error);
      res.status(500).json({ error: 'Failed to list payment intents' });
    }
  });

  // Register checkout routes first (includes public order endpoint)
  registerCheckoutRoutes(app);
  
  // Register e-commerce routes (includes authenticated order endpoint)
  // registerEcommerceRoutes(app); // Disabled to avoid conflicts with complete routes

  // Register complete e-commerce routes with full functionality
  registerCompleteEcommerceRoutes(app);

  // Register vendor routes
  app.use('/api/vendor', vendorRoutes);

  // Register user preferences routes
  app.use(userPreferencesRoutes);

  // Register community routes for intelligent question management
  app.use('/api/community', communityRoutes);

  // Register creator economy routes
  app.use('/api/creator', creatorEconomyRoutes);

  // Register community rewards routes
  app.use('/api/rewards', rewardsRoutes);

  // Register notifications routes
  app.use(notificationsRoutes);

  // Unified Import System Routes
  const { unifiedImportService } = await import('./services/unifiedImportService');

  // Get unified categories with stats
  app.get('/api/unified/categories', async (req, res) => {
    try {
      const categories = await unifiedImportService.getUnifiedCategoriesWithStats();
      res.json(categories);
    } catch (error) {
      console.error('Error fetching unified categories:', error);
      res.status(500).json({ error: 'Failed to fetch categories' });
    }
  });

  // Search unified products across platforms
  app.get('/api/unified/products/search', async (req, res) => {
    try {
      const { q, category, platforms, limit = 20, offset = 0 } = req.query;
      const platformArray = typeof platforms === 'string' ? platforms.split(',') : [];
      
      const products = await unifiedImportService.searchUnifiedProducts(
        q as string,
        category as string,
        platformArray,
        Number(limit),
        Number(offset)
      );
      
      res.json(products);
    } catch (error) {
      console.error('Error searching unified products:', error);
      res.status(500).json({ error: 'Failed to search products' });
    }
  });

  // Start WooCommerce import session
  app.post('/api/unified/import/start', async (req, res) => {
    try {
      const importConfig = req.body;
      const sessionId = await unifiedImportService.startImportSession(importConfig);
      res.json({ sessionId, status: 'started' });
    } catch (error) {
      console.error('Error starting import session:', error);
      res.status(500).json({ error: 'Failed to start import session' });
    }
  });

  // Process single WooCommerce product (for webhook integration)
  app.post('/api/unified/import/product', async (req, res) => {
    try {
      const { wooProduct, config, sessionId } = req.body;
      const result = await unifiedImportService.processWooCommerceProduct(
        wooProduct,
        config,
        sessionId
      );
      
      if (result) {
        res.json({ success: true, product: result });
      } else {
        res.status(400).json({ success: false, error: 'Product processing failed' });
      }
    } catch (error) {
      console.error('Error processing WooCommerce product:', error);
      res.status(500).json({ error: 'Failed to process product' });
    }
  });

  // Complete import session
  app.post('/api/unified/import/complete/:sessionId', async (req, res) => {
    try {
      const { sessionId } = req.params;
      const { stats } = req.body;
      await unifiedImportService.completeImportSession(Number(sessionId), stats);
      res.json({ success: true });
    } catch (error) {
      console.error('Error completing import session:', error);
      res.status(500).json({ error: 'Failed to complete import session' });
    }
  });

  // Seed unified categories (for development)
  app.post('/api/unified/seed-categories', async (req, res) => {
    try {
      const { seedUnifiedCategories } = await import('./seedUnifiedCategories');
      await seedUnifiedCategories();
      res.json({ success: true, message: 'Unified categories seeded successfully' });
    } catch (error) {
      console.error('Error seeding unified categories:', error);
      res.status(500).json({ error: 'Failed to seed categories' });
    }
  });

  // WooCommerce Integration Routes
  const wooCommerceService = new WooCommerceService();

  // Test WooCommerce connection
  app.get('/api/woocommerce/test', async (req, res) => {
    try {
      const products = await wooCommerceService.fetchProducts(1, 5);
      res.json({ 
        success: true, 
        message: 'WooCommerce connection successful',
        sampleProducts: products.length,
        connection: 'active'
      });
    } catch (error) {
      console.error('WooCommerce connection test failed:', error);
      res.status(500).json({ 
        success: false, 
        error: error instanceof Error ? error.message : 'Connection failed'
      });
    }
  });

  // Fetch WooCommerce products
  app.get('/api/woocommerce/products', async (req, res) => {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const perPage = parseInt(req.query.per_page as string) || 20;
      
      const products = await wooCommerceService.fetchProducts(page, perPage);
      res.json(products);
    } catch (error) {
      console.error('Error fetching WooCommerce products:', error);
      res.status(500).json({ 
        error: error instanceof Error ? error.message : 'Failed to fetch products'
      });
    }
  });

  // Fetch WooCommerce categories
  app.get('/api/woocommerce/categories', async (req, res) => {
    try {
      const categories = await wooCommerceService.fetchCategories();
      res.json(categories);
    } catch (error) {
      console.error('Error fetching WooCommerce categories:', error);
      res.status(500).json({ 
        error: error instanceof Error ? error.message : 'Failed to fetch categories'
      });
    }
  });

  // Import WooCommerce products to AVEENIX
  app.post('/api/woocommerce/import', async (req, res) => {
    try {
      const page = parseInt(req.body.page) || 1;
      const perPage = parseInt(req.body.per_page) || 20;
      
      const result = await wooCommerceService.importProducts(page, perPage, true);
      console.log('Import result:', { imported: result.imported, saved: result.saved });
      res.json(result);
    } catch (error) {
      console.error('Error importing WooCommerce products:', error);
      res.status(500).json({ 
        success: false,
        error: error instanceof Error ? error.message : 'Import failed'
      });
    }
  });

  // Get stored WooCommerce products from database
  app.get('/api/woocommerce/stored-products', async (req, res) => {
    try {
      const wooProducts = await storage.getProducts({ sourcePlatform: 'woocommerce' });
      res.json({
        success: true,
        count: wooProducts.length,
        products: wooProducts
      });
    } catch (error) {
      console.error('Error fetching stored WooCommerce products:', error);
      res.status(500).json({ 
        success: false,
        error: error instanceof Error ? error.message : 'Database query failed'
      });
    }
  });

  // Product Management API Routes
  app.get('/api/product-management/products', async (req, res) => {
    try {
      const status = req.query.status as string || 'pending';
      const products = await storage.getProductsByApprovalStatus(status);
      res.json(products);
    } catch (error) {
      console.error('Error fetching products by approval status:', error);
      res.status(500).json({ error: 'Failed to fetch products' });
    }
  });

  app.post('/api/product-management/approve', async (req, res) => {
    try {
      const { productIds } = req.body;
      const approvedBy = 1; // TODO: Get from authenticated user
      const count = await storage.approveProducts(productIds, approvedBy);
      res.json({ success: true, count });
    } catch (error) {
      console.error('Error approving products:', error);
      res.status(500).json({ error: 'Failed to approve products' });
    }
  });

  app.post('/api/product-management/reject', async (req, res) => {
    try {
      const { productIds, reason } = req.body;
      const rejectedBy = 1; // TODO: Get from authenticated user
      const count = await storage.rejectProducts(productIds, reason, rejectedBy);
      res.json({ success: true, count });
    } catch (error) {
      console.error('Error rejecting products:', error);
      res.status(500).json({ error: 'Failed to reject products' });
    }
  });

  app.post('/api/product-management/publish', async (req, res) => {
    try {
      const { productIds } = req.body;
      const count = await storage.publishProducts(productIds);
      res.json({ success: true, count });
    } catch (error) {
      console.error('Error publishing products:', error);
      res.status(500).json({ error: 'Failed to publish products' });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
