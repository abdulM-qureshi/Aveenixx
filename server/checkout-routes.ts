import type { Express } from "express";
import { orders, orderItems, addresses, promoCodes } from "@shared/schema";
import { storage } from "./storage";
import { z } from "zod";

// Validation schemas
const checkoutSchema = z.object({
  items: z.array(z.object({
    id: z.string(),
    quantity: z.number().min(1),
    price: z.number().min(0)
  })),
  shippingAddress: z.object({
    firstName: z.string().min(1),
    lastName: z.string().min(1),
    address: z.string().min(1),
    apartment: z.string().optional(),
    city: z.string().min(1),
    state: z.string().min(1),
    zipCode: z.string().min(1),
    country: z.string().min(1),
    phone: z.string().min(1)
  }),
  paymentMethod: z.object({
    type: z.enum(['card', 'paypal', 'apple', 'google']),
    cardNumber: z.string().optional(),
    expiryDate: z.string().optional(),
    cvv: z.string().optional(),
    nameOnCard: z.string().optional()
  }),
  shippingMethod: z.enum(['standard', 'express', 'overnight']),
  promoCode: z.string().optional(),
  isGuest: z.boolean(),
  guestInfo: z.object({
    email: z.string().email(),
    firstName: z.string().min(1),
    lastName: z.string().min(1)
  }).optional()
});

const promoCodeSchema = z.object({
  code: z.string().min(1),
  subtotal: z.number().min(0)
});

export function registerCheckoutRoutes(app: Express) {
  // Create order
  app.post("/api/orders", async (req, res) => {
    try {
      const orderData = req.body;
      
      // Generate order number
      const orderNumber = `AVX-${new Date().getFullYear()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
      
      // Calculate totals from the provided pricing data
      const { pricing } = orderData;
      
      // Create order object
      const order = {
        id: orderNumber,
        orderNumber,
        status: 'confirmed',
        paymentStatus: 'paid',
        items: orderData.items,
        shippingAddress: orderData.shippingAddress,
        shippingMethod: orderData.shippingMethod,
        paymentMethod: orderData.paymentMethod,
        subtotal: pricing.subtotal,
        shippingCost: pricing.shippingCost,
        tax: pricing.tax,
        total: pricing.total,
        createdAt: new Date().toISOString(),
        estimatedDelivery: getEstimatedDelivery(orderData.shippingMethod),
        guestInfo: orderData.guest || null
      };
      
      // In a real app, this would save to database
      // For now, we'll just return the order data
      
      res.json({
        success: true,
        orderId: orderNumber,
        order
      });
    } catch (error) {
      console.error('Order creation error:', error);
      res.status(400).json({ 
        success: false, 
        message: "Failed to create order" 
      });
    }
  });

  // Apply promo code
  app.post("/api/checkout/promo-code", async (req, res) => {
    try {
      const { code, subtotal } = promoCodeSchema.parse(req.body);
      
      // Mock promo code validation
      const promoCodes: Record<string, { type: 'percentage' | 'fixed', value: number, minimumAmount?: number }> = {
        'SAVE20': { type: 'percentage', value: 20, minimumAmount: 50 },
        'FIRST10': { type: 'fixed', value: 10 },
        'WELCOME15': { type: 'percentage', value: 15, minimumAmount: 30 },
        'FREESHIP': { type: 'percentage', value: 0, minimumAmount: 0 } // Special case for free shipping
      };
      
      const promoCode = promoCodes[code.toUpperCase()];
      
      if (!promoCode) {
        return res.status(400).json({ 
          success: false, 
          message: "Invalid promo code" 
        });
      }
      
      if (promoCode.minimumAmount && subtotal < promoCode.minimumAmount) {
        return res.status(400).json({ 
          success: false, 
          message: `Minimum order amount of $${promoCode.minimumAmount} required` 
        });
      }
      
      let discountAmount = 0;
      if (promoCode.type === 'percentage') {
        discountAmount = subtotal * (promoCode.value / 100);
      } else {
        discountAmount = promoCode.value;
      }
      
      res.json({
        success: true,
        discount: {
          code: code.toUpperCase(),
          type: promoCode.type,
          value: promoCode.value,
          amount: discountAmount
        }
      });
    } catch (error) {
      res.status(400).json({ 
        success: false, 
        message: "Invalid request data" 
      });
    }
  });

  // Calculate shipping
  app.post("/api/checkout/shipping", async (req, res) => {
    try {
      const { method, subtotal } = req.body;
      
      const shippingRates = {
        standard: { price: 9.99, time: "5-7 business days" },
        express: { price: 19.99, time: "2-3 business days" },
        overnight: { price: 29.99, time: "1 business day" }
      };
      
      const rate = shippingRates[method as keyof typeof shippingRates];
      
      if (!rate) {
        return res.status(400).json({ 
          success: false, 
          message: "Invalid shipping method" 
        });
      }
      
      // Free shipping for orders over $50 with standard shipping
      const shippingCost = (subtotal > 50 && method === 'standard') ? 0 : rate.price;
      
      res.json({
        success: true,
        shipping: {
          method,
          cost: shippingCost,
          time: rate.time
        }
      });
    } catch (error) {
      res.status(400).json({ 
        success: false, 
        message: "Invalid request data" 
      });
    }
  });

  // Process checkout
  app.post("/api/checkout/process", async (req, res) => {
    try {
      const checkoutData = checkoutSchema.parse(req.body);
      
      // Generate order number
      const orderNumber = `AVX-${new Date().getFullYear()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
      
      // Calculate totals
      const subtotal = checkoutData.items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
      const tax = subtotal * 0.08; // 8% tax
      
      // Calculate shipping
      const shippingRates = {
        standard: subtotal > 50 ? 0 : 9.99,
        express: 19.99,
        overnight: 29.99
      };
      const shippingCost = shippingRates[checkoutData.shippingMethod];
      
      // Calculate promo discount
      let discountAmount = 0;
      if (checkoutData.promoCode) {
        const promoCodes: Record<string, { type: 'percentage' | 'fixed', value: number }> = {
          'SAVE20': { type: 'percentage', value: 20 },
          'FIRST10': { type: 'fixed', value: 10 },
          'WELCOME15': { type: 'percentage', value: 15 },
          'FREESHIP': { type: 'percentage', value: 0 }
        };
        
        const promoCode = promoCodes[checkoutData.promoCode.toUpperCase()];
        if (promoCode) {
          if (promoCode.type === 'percentage') {
            discountAmount = subtotal * (promoCode.value / 100);
          } else {
            discountAmount = promoCode.value;
          }
        }
      }
      
      const total = subtotal + tax + shippingCost - discountAmount;
      
      // Mock order creation (in a real app, this would save to database)
      const order = {
        id: orderNumber,
        orderNumber,
        status: 'confirmed',
        paymentStatus: 'paid',
        items: checkoutData.items,
        shippingAddress: checkoutData.shippingAddress,
        shippingMethod: checkoutData.shippingMethod,
        paymentMethod: checkoutData.paymentMethod,
        subtotal,
        shippingCost,
        tax,
        discountAmount,
        total,
        createdAt: new Date().toISOString(),
        estimatedDelivery: getEstimatedDelivery(checkoutData.shippingMethod)
      };
      
      // Simulate payment processing delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      res.json({
        success: true,
        order
      });
    } catch (error) {
      console.error('Checkout error:', error);
      res.status(400).json({ 
        success: false, 
        message: "Failed to process checkout" 
      });
    }
  });

  // Get order details
  app.get("/api/orders/:orderNumber", async (req, res) => {
    try {
      const { orderNumber } = req.params;
      
      // Mock order data (in a real app, this would query from database)
      const mockOrder = {
        id: orderNumber,
        orderNumber,
        status: 'confirmed',
        paymentStatus: 'paid',
        date: new Date().toLocaleDateString('en-US', { 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric' 
        }),
        items: [
          {
            id: "1",
            name: "Apple Watch Series 9",
            price: 399.99,
            quantity: 1,
            image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=500&h=500&fit=crop",
            brand: "Apple",
            color: "Midnight",
            size: "45mm"
          },
          {
            id: "2",
            name: "Sony WH-1000XM4 Wireless Headphones",
            price: 149.99,
            quantity: 2,
            image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&h=500&fit=crop",
            brand: "Sony",
            color: "Black"
          }
        ],
        shippingAddress: {
          name: "John Doe",
          street: "123 Main Street",
          city: "Anytown",
          state: "CA",
          zipCode: "12345",
          phone: "(555) 123-4567"
        },
        shippingMethod: "Standard Shipping",
        paymentMethod: {
          type: "Credit Card",
          last4: "4321",
          brand: "Visa"
        },
        subtotal: 699.97,
        shippingCost: 0,
        tax: 55.998,
        discountAmount: 0,
        total: 755.968,
        estimatedDelivery: "January 18-20, 2025"
      };
      
      res.json({ success: true, order: mockOrder });
    } catch (error) {
      res.status(404).json({ 
        success: false, 
        message: "Order not found" 
      });
    }
  });
}

function getEstimatedDelivery(shippingMethod: string): string {
  const today = new Date();
  let deliveryDays = 5; // Default to standard shipping
  
  switch (shippingMethod) {
    case 'express':
      deliveryDays = 2;
      break;
    case 'overnight':
      deliveryDays = 1;
      break;
    case 'standard':
    default:
      deliveryDays = 5;
      break;
  }
  
  const deliveryDate = new Date(today);
  deliveryDate.setDate(today.getDate() + deliveryDays);
  
  const endDate = new Date(deliveryDate);
  endDate.setDate(deliveryDate.getDate() + 2);
  
  return `${deliveryDate.toLocaleDateString('en-US', { 
    month: 'long', 
    day: 'numeric' 
  })}-${endDate.getDate()}, ${deliveryDate.getFullYear()}`;
}