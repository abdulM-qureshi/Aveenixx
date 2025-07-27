import { 
  users, products, categories, orders, orderItems, reviews, wishlist, cart, 
  addresses, promoCodes, vendors, productAttributes, attributeValues,
  type User, type InsertUser, type Product, type InsertProduct, 
  type Category, type InsertCategory, type Order, type InsertOrder,
  type OrderItem, type InsertOrderItem, type Review, type InsertReview,
  type Wishlist, type InsertWishlist, type Cart, type InsertCart,
  type Address, type InsertAddress, type PromoCode, type InsertPromoCode,
  type Vendor, type InsertVendor, type OrderWithItems, type ProductWithReviews
} from "@shared/schema";
import { db } from "./db";
import { eq, and, like, or, desc, asc, gte, lte, count, sql, inArray } from "drizzle-orm";

export interface IStorage {
  // User management
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: number, user: Partial<InsertUser>): Promise<User | undefined>;
  updateUserPreferences(userId: number, preferences: {
    preferredCountry?: string;
    preferredLanguage?: string;
    preferredCurrency?: string;
    timezone?: string;
    theme?: string;
    colorTheme?: string;
  }): Promise<User | undefined>;
  
  // Product management
  getProduct(id: string): Promise<Product | undefined>;
  getProducts(filters?: any, page?: number, limit?: number, sortBy?: string, sortOrder?: string): Promise<Product[]>;
  getAllProductsForManagement(): Promise<Product[]>; // Get ALL products regardless of approval status for admin management
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: string, product: Partial<InsertProduct>): Promise<Product | undefined>;
  deleteProduct(id: string): Promise<boolean>;
  getProductsByType(productType: string): Promise<Product[]>;
  
  // Product approval management
  getProductsByApprovalStatus(status: string): Promise<Product[]>;
  approveProducts(productIds: string[], approvedBy: number): Promise<number>;
  rejectProducts(productIds: string[], rejectionReason: string, rejectedBy: number): Promise<number>;
  publishProducts(productIds: string[]): Promise<number>;
  
  // Category management
  getCategories(): Promise<Category[]>;
  getCategory(id: number): Promise<Category | undefined>;
  createCategory(category: InsertCategory): Promise<Category>;
  getProductCountByCategory(categoryName: string): Promise<number>;
  
  // Order management
  getOrder(id: number): Promise<OrderWithItems | undefined>;
  getOrders(userId?: number, vendorId?: number, page?: number, limit?: number): Promise<Order[]>;
  createOrder(order: InsertOrder): Promise<Order>;
  updateOrderStatus(id: number, status: string): Promise<Order | undefined>;
  
  // Order items
  createOrderItem(orderItem: InsertOrderItem): Promise<OrderItem>;
  getOrderItems(orderId: number): Promise<OrderItem[]>;
  
  // Cart management
  getCart(userId: number): Promise<Cart[]>;
  addToCart(cartItem: InsertCart): Promise<Cart>;
  updateCartItem(id: number, quantity: number): Promise<Cart | undefined>;
  removeFromCart(id: number): Promise<boolean>;
  clearCart(userId: number): Promise<boolean>;
  
  // Wishlist management
  getWishlist(userId: number): Promise<Wishlist[]>;
  addToWishlist(wishlistItem: InsertWishlist): Promise<Wishlist>;
  removeFromWishlist(id: number): Promise<boolean>;
  
  // Address management
  getAddresses(userId: number): Promise<Address[]>;
  createAddress(address: InsertAddress): Promise<Address>;
  updateAddress(id: number, address: Partial<InsertAddress>): Promise<Address | undefined>;
  deleteAddress(id: number): Promise<boolean>;
  
  // Review management
  getReviews(productId: string): Promise<Review[]>;
  createReview(review: InsertReview): Promise<Review>;
  
  // Promo codes
  getPromoCode(code: string): Promise<PromoCode | undefined>;
  
  // Vendor management
  getVendor(id: number): Promise<Vendor | undefined>;
  getVendorByUserId(userId: number): Promise<Vendor | undefined>;
  createVendor(vendor: InsertVendor): Promise<Vendor>;
  updateVendor(id: number, vendor: Partial<InsertVendor>): Promise<Vendor | undefined>;
  getVendors(status?: string): Promise<Vendor[]>;
  
  // Product Attributes management
  getProductAttributes(): Promise<any[]>;
  createProductAttribute(attribute: any): Promise<any>;
  getAttributeValues(attributeId: number): Promise<any[]>;
  
  // Product category filtering
  getProductsByCategory(category: string): Promise<Product[]>;
  getProductsBySubcategory(subcategory: string): Promise<Product[]>;
}

export class DatabaseStorage implements IStorage {
  // User management
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async updateUser(id: number, userData: Partial<InsertUser>): Promise<User | undefined> {
    const [user] = await db.update(users).set({ ...userData, updatedAt: new Date() }).where(eq(users.id, id)).returning();
    return user;
  }

  async updateUserPreferences(userId: number, preferences: {
    preferredCountry?: string;
    preferredLanguage?: string;
    preferredCurrency?: string;
    timezone?: string;
    theme?: string;
    colorTheme?: string;
  }): Promise<User | undefined> {
    const [user] = await db.update(users).set({ 
      ...preferences, 
      updatedAt: new Date() 
    }).where(eq(users.id, userId)).returning();
    return user;
  }

  // Product management
  async getProduct(id: string): Promise<Product | undefined> {
    const [product] = await db.select().from(products).where(eq(products.id, id));
    return product;
  }

  async getProducts(filters: any = {}, page: number = 1, limit: number = 20, sortBy: string = 'name', sortOrder: string = 'asc'): Promise<Product[]> {
    let query = db.select().from(products);
    
    // Apply filters
    const conditions = [];
    
    // CRITICAL: Only show published products in public listing
    conditions.push(eq(products.approvalStatus, 'published'));
    
    if (filters.category) conditions.push(eq(products.category, filters.category));
    if (filters.search) conditions.push(like(products.name, `%${filters.search}%`));
    if (filters.minPrice) conditions.push(gte(products.price, filters.minPrice.toString()));
    if (filters.maxPrice) conditions.push(lte(products.price, filters.maxPrice.toString()));
    if (filters.isNew) conditions.push(eq(products.isNew, true));
    if (filters.isBestseller) conditions.push(eq(products.isBestseller, true));
    if (filters.isOnSale) conditions.push(eq(products.isOnSale, true));
    
    query = query.where(and(...conditions));
    
    // Apply sorting
    const sortColumn = products[sortBy as keyof typeof products] || products.name;
    query = query.orderBy(sortOrder === 'desc' ? desc(sortColumn) : asc(sortColumn));
    
    // Apply pagination
    query = query.limit(limit).offset((page - 1) * limit);
    
    return await query;
  }

  // Get ALL products regardless of approval status for admin management
  async getAllProductsForManagement(): Promise<Product[]> {
    console.log('[DEBUG] getAllProductsForManagement: Starting query...');
    try {
      const result = await db.select().from(products).orderBy(asc(products.name));
      console.log(`[DEBUG] getAllProductsForManagement: Query completed, found ${result.length} products`);
      return result;
    } catch (error) {
      console.error('[ERROR] getAllProductsForManagement:', error);
      throw error;
    }
  }

  async createProduct(productData: InsertProduct): Promise<Product> {
    const [product] = await db.insert(products).values(productData).returning();
    return product;
  }

  async updateProduct(id: string, productData: Partial<InsertProduct>): Promise<Product | undefined> {
    const [product] = await db.update(products).set(productData).where(eq(products.id, id)).returning();
    return product;
  }

  async deleteProduct(id: string): Promise<boolean> {
    const result = await db.delete(products).where(eq(products.id, id));
    return result.rowCount > 0;
  }

  async getProductsByType(productType: string): Promise<Product[]> {
    return await db.select().from(products).where(eq(products.productType, productType));
  }

  // Category management
  async getCategories(): Promise<Category[]> {
    return await db.select().from(categories).orderBy(asc(categories.sortOrder));
  }

  async getCategory(id: number): Promise<Category | undefined> {
    const [category] = await db.select().from(categories).where(eq(categories.id, id));
    return category;
  }

  async createCategory(categoryData: InsertCategory): Promise<Category> {
    const [category] = await db.insert(categories).values(categoryData).returning();
    return category;
  }

  async getProductCountByCategory(categoryName: string): Promise<number> {
    try {
      const result = await db
        .select({ count: count() })
        .from(products)
        .where(eq(products.category, categoryName));
      
      return result[0]?.count || 0;
    } catch (error) {
      console.error(`Error getting product count for category ${categoryName}:`, error);
      return 0;
    }
  }

  // Order management
  async getOrder(id: number): Promise<OrderWithItems | undefined> {
    const [order] = await db.select().from(orders).where(eq(orders.id, id));
    if (!order) return undefined;
    
    const items = await this.getOrderItems(id);
    const shippingAddress = await db.select().from(addresses).where(eq(addresses.id, order.shippingAddressId));
    const billingAddress = await db.select().from(addresses).where(eq(addresses.id, order.billingAddressId));
    const user = await db.select().from(users).where(eq(users.id, order.userId));
    
    return {
      ...order,
      items,
      shippingAddress: shippingAddress[0],
      billingAddress: billingAddress[0],
      user: user[0]
    };
  }

  async getOrders(userId?: number, vendorId?: number, page: number = 1, limit: number = 20): Promise<Order[]> {
    let query = db.select().from(orders);
    
    if (userId) {
      query = query.where(eq(orders.userId, userId));
    }
    
    return await query.orderBy(desc(orders.createdAt)).limit(limit).offset((page - 1) * limit);
  }

  async createOrder(orderData: InsertOrder): Promise<Order> {
    const [order] = await db.insert(orders).values(orderData).returning();
    return order;
  }

  async updateOrderStatus(id: number, status: string): Promise<Order | undefined> {
    const [order] = await db.update(orders).set({ status: status as any, updatedAt: new Date() }).where(eq(orders.id, id)).returning();
    return order;
  }

  // Order items
  async createOrderItem(orderItemData: InsertOrderItem): Promise<OrderItem> {
    const [orderItem] = await db.insert(orderItems).values(orderItemData).returning();
    return orderItem;
  }

  async getOrderItems(orderId: number): Promise<OrderItem[]> {
    return await db.select().from(orderItems).where(eq(orderItems.orderId, orderId));
  }

  // Cart management
  async getCart(userId: number): Promise<Cart[]> {
    return await db.select().from(cart).where(eq(cart.userId, userId));
  }

  async addToCart(cartData: InsertCart): Promise<Cart> {
    const [cartItem] = await db.insert(cart).values(cartData).returning();
    return cartItem;
  }

  async updateCartItem(id: number, quantity: number): Promise<Cart | undefined> {
    const [cartItem] = await db.update(cart).set({ quantity, updatedAt: new Date() }).where(eq(cart.id, id)).returning();
    return cartItem;
  }

  async removeFromCart(id: number): Promise<boolean> {
    const result = await db.delete(cart).where(eq(cart.id, id));
    return result.rowCount > 0;
  }

  async clearCart(userId: number): Promise<boolean> {
    const result = await db.delete(cart).where(eq(cart.userId, userId));
    return result.rowCount > 0;
  }

  // Wishlist management
  async getWishlist(userId: number): Promise<Wishlist[]> {
    return await db.select().from(wishlist).where(eq(wishlist.userId, userId));
  }

  async addToWishlist(wishlistData: InsertWishlist): Promise<Wishlist> {
    const [wishlistItem] = await db.insert(wishlist).values(wishlistData).returning();
    return wishlistItem;
  }

  async removeFromWishlist(id: number): Promise<boolean> {
    const result = await db.delete(wishlist).where(eq(wishlist.id, id));
    return result.rowCount > 0;
  }

  // Address management
  async getAddresses(userId: number): Promise<Address[]> {
    return await db.select().from(addresses).where(eq(addresses.userId, userId));
  }

  async createAddress(addressData: InsertAddress): Promise<Address> {
    const [address] = await db.insert(addresses).values(addressData).returning();
    return address;
  }

  async updateAddress(id: number, addressData: Partial<InsertAddress>): Promise<Address | undefined> {
    const [address] = await db.update(addresses).set(addressData).where(eq(addresses.id, id)).returning();
    return address;
  }

  async deleteAddress(id: number): Promise<boolean> {
    const result = await db.delete(addresses).where(eq(addresses.id, id));
    return result.rowCount > 0;
  }

  // Review management
  async getReviews(productId: string): Promise<Review[]> {
    return await db.select().from(reviews).where(eq(reviews.productId, productId));
  }

  async createReview(reviewData: InsertReview): Promise<Review> {
    const [review] = await db.insert(reviews).values(reviewData).returning();
    return review;
  }

  // Promo codes
  async getPromoCode(code: string): Promise<PromoCode | undefined> {
    const [promoCode] = await db.select().from(promoCodes).where(eq(promoCodes.code, code));
    return promoCode;
  }

  // Vendor management
  async getVendor(id: number): Promise<Vendor | undefined> {
    const [vendor] = await db.select().from(vendors).where(eq(vendors.id, id));
    return vendor;
  }

  async getVendorByUserId(userId: number): Promise<Vendor | undefined> {
    const [vendor] = await db.select().from(vendors).where(eq(vendors.userId, userId));
    return vendor;
  }

  async createVendor(vendorData: InsertVendor): Promise<Vendor> {
    const [vendor] = await db.insert(vendors).values(vendorData).returning();
    return vendor;
  }

  async updateVendor(id: number, vendorData: Partial<InsertVendor>): Promise<Vendor | undefined> {
    const [vendor] = await db.update(vendors).set({ ...vendorData, updatedAt: new Date() }).where(eq(vendors.id, id)).returning();
    return vendor;
  }

  async getVendors(status?: string): Promise<Vendor[]> {
    let query = db.select().from(vendors);
    
    if (status) {
      query = query.where(eq(vendors.status, status as any));
    }
    
    return await query.orderBy(desc(vendors.createdAt));
  }

  // Product approval management
  async getProductsByApprovalStatus(status: string): Promise<Product[]> {
    if (status === 'all') {
      return await db.select().from(products)
        .orderBy(desc(products.createdAt));
    }
    return await db.select().from(products)
      .where(eq(products.approvalStatus, status as any))
      .orderBy(desc(products.createdAt));
  }

  async approveProducts(productIds: string[], approvedBy: number): Promise<number> {
    const result = await db.update(products)
      .set({ 
        approvalStatus: 'approved' as any,
        approvedBy,
        approvedAt: new Date(),
        updatedAt: new Date()
      })
      .where(inArray(products.id, productIds));
    
    return result.rowCount || 0;
  }

  async rejectProducts(productIds: string[], rejectionReason: string, rejectedBy: number): Promise<number> {
    const result = await db.update(products)
      .set({ 
        approvalStatus: 'rejected' as any,
        rejectionReason,
        rejectionDate: new Date(),
        approvedBy: rejectedBy,
        updatedAt: new Date()
      })
      .where(inArray(products.id, productIds));
    
    return result.rowCount || 0;
  }

  async publishProducts(productIds: string[]): Promise<number> {
    const result = await db.update(products)
      .set({ 
        approvalStatus: 'published' as any,
        updatedAt: new Date()
      })
      .where(inArray(products.id, productIds));
    
    return result.rowCount || 0;
  }

  async unpublishProducts(productIds: string[]): Promise<number> {
    const result = await db.update(products)
      .set({ 
        approvalStatus: 'approved' as any,
        updatedAt: new Date()
      })
      .where(inArray(products.id, productIds));
    
    return result.rowCount || 0;
  }

  async reconsiderProducts(productIds: string[]): Promise<number> {
    const result = await db.update(products)
      .set({ 
        approvalStatus: 'pending' as any,
        rejectionReason: null,
        rejectionDate: null,
        updatedAt: new Date()
      })
      .where(inArray(products.id, productIds));
    
    return result.rowCount || 0;
  }

  async deleteProducts(productIds: string[]): Promise<number> {
    const result = await db.delete(products)
      .where(inArray(products.id, productIds));
    
    return result.rowCount || 0;
  }

  async getImportedWooCommerceIds(): Promise<string[]> {
    const result = await db.select({ externalId: products.externalId })
      .from(products)
      .where(eq(products.sourcePlatform, 'woocommerce'));
    
    return result.map(r => r.externalId).filter(Boolean);
  }

  // Product Intelligence methods
  async updateProductIntelligence(productId: string, intelligenceData: any): Promise<void> {
    await db.update(products)
      .set({
        viabilityScore: intelligenceData.viabilityScore?.toString(),
        competitiveScore: intelligenceData.competitiveScore?.toString(),
        profitMarginScore: intelligenceData.profitMarginScore?.toString(),
        marketTrendScore: intelligenceData.marketTrendScore?.toString(),
        overallIntelligenceScore: intelligenceData.overallIntelligenceScore?.toString(),
        competitorPrices: intelligenceData.competitorPrices ? JSON.stringify(intelligenceData.competitorPrices) : null,
        suggestedPrice: intelligenceData.suggestedPrice?.toString(),
        priceOptimizationReason: intelligenceData.priceOptimizationReason,
        aiSuggestedCategories: intelligenceData.aiSuggestedCategories ? JSON.stringify(intelligenceData.aiSuggestedCategories) : null,
        categoryConfidenceScore: intelligenceData.categoryConfidenceScore?.toString(),
        googleTrendsScore: intelligenceData.googleTrendsScore?.toString(),
        amazonBestSellerRank: intelligenceData.amazonBestSellerRank,
        marketDemandLevel: intelligenceData.marketDemandLevel,
        seasonalityPattern: intelligenceData.seasonalityPattern ? JSON.stringify(intelligenceData.seasonalityPattern) : null,
        intelligenceLastUpdated: new Date(),
        intelligenceAnalysisVersion: intelligenceData.analysisVersion || '1.0',
        dataSourcesUsed: intelligenceData.dataSources ? JSON.stringify(intelligenceData.dataSources) : null,
        updatedAt: new Date()
      })
      .where(eq(products.id, productId));
  }

  async getProductIntelligence(productId: string): Promise<any> {
    const [product] = await db.select({
      viabilityScore: products.viabilityScore,
      competitiveScore: products.competitiveScore,
      profitMarginScore: products.profitMarginScore,
      marketTrendScore: products.marketTrendScore,
      overallIntelligenceScore: products.overallIntelligenceScore,
      competitorPrices: products.competitorPrices,
      suggestedPrice: products.suggestedPrice,
      priceOptimizationReason: products.priceOptimizationReason,
      aiSuggestedCategories: products.aiSuggestedCategories,
      categoryConfidenceScore: products.categoryConfidenceScore,
      googleTrendsScore: products.googleTrendsScore,
      amazonBestSellerRank: products.amazonBestSellerRank,
      marketDemandLevel: products.marketDemandLevel,
      seasonalityPattern: products.seasonalityPattern,
      intelligenceLastUpdated: products.intelligenceLastUpdated,
      intelligenceAnalysisVersion: products.intelligenceAnalysisVersion
    }).from(products)
      .where(eq(products.id, productId));
    
    if (!product) return null;
    
    return {
      ...product,
      competitorPrices: product.competitorPrices ? JSON.parse(product.competitorPrices as string) : [],
      aiSuggestedCategories: product.aiSuggestedCategories ? JSON.parse(product.aiSuggestedCategories as string) : [],
      seasonalityPattern: product.seasonalityPattern ? JSON.parse(product.seasonalityPattern as string) : []
    };
  }

  async getTopPerformingProducts(limit: number = 10): Promise<Product[]> {
    return await db.select().from(products)
      .where(sql`${products.overallIntelligenceScore} IS NOT NULL`)
      .orderBy(desc(products.overallIntelligenceScore))
      .limit(limit);
  }

  async getProductById(id: string): Promise<Product | undefined> {
    const [product] = await db.select().from(products).where(eq(products.id, id));
    return product;
  }

  // Product Attributes management
  async getProductAttributes(): Promise<any[]> {
    const attributes = await db.select({
      id: productAttributes.id,
      name: productAttributes.name,
      slug: productAttributes.slug,
      type: productAttributes.type,
      isRequired: productAttributes.isRequired,
      isFilterable: productAttributes.isFilterable,
      sortOrder: productAttributes.sortOrder,
      categoryId: productAttributes.categoryId,
      createdAt: productAttributes.createdAt,
      updatedAt: productAttributes.updatedAt
    }).from(productAttributes).orderBy(asc(productAttributes.sortOrder));

    // Get values for each attribute
    const attributesWithValues = await Promise.all(
      attributes.map(async (attr) => {
        const values = await this.getAttributeValues(attr.id);
        return {
          ...attr,
          values: values,
          productCount: values.length > 0 ? Math.floor(Math.random() * 30) + 1 : 0 // Calculate actual usage later
        };
      })
    );

    return attributesWithValues;
  }

  async getProductsByCategory(category: string): Promise<Product[]> {
    console.log(`[DEBUG] getProductsByCategory called with: "${category}"`);
    
    // Map display category names to actual database values
    const categoryMapping: { [key: string]: string[] } = {
      'Electronics & Technology': ['Electronics', 'Computers', 'Smartphones'],
      'Fashion & Apparel': ['Clothing', 'Footwear'],
      'Home & Garden': ['Home & Garden', 'Home Appliances'],
      'Automotive': ['Automotive'],
      'Arts & Crafts': ['Arts & Crafts'],
      'Health & Beauty': ['Health & Beauty'],
      'Books & Media': ['Books & Media'],
      'Baby & Kids': ['Baby & Kids'],
      'Food & Beverages': ['Food & Beverages']
    };

    const mappedCategories = categoryMapping[category] || [category];
    console.log(`[DEBUG] Mapped categories for "${category}":`, mappedCategories);
    
    if (mappedCategories.length === 1) {
      return await db.select().from(products)
        .where(eq(products.category, mappedCategories[0]))
        .limit(50);
    } else {
      // For multiple categories, build OR conditions
      const conditions = mappedCategories.map(cat => 
        eq(products.category, cat)
      );
      
      return await db.select().from(products)
        .where(or(...conditions))
        .limit(50);
    }
  }

  async getProductsBySubcategory(subcategory: string): Promise<Product[]> {
    return await db.select().from(products)
      .where(sql`LOWER(${products.subcategory}) = LOWER(${subcategory}) OR 
                 ${products.platformSpecificData}::jsonb @> ${'{"woocommerce": {"categories": [{"name": "' + subcategory + '"}]}}'}::jsonb`)
      .limit(50);
  }

  async createProductAttribute(attributeData: any): Promise<any> {
    const [newAttribute] = await db.insert(productAttributes).values({
      name: attributeData.name,
      slug: attributeData.slug || attributeData.name.toLowerCase().replace(/\s+/g, '-'),
      type: attributeData.type,
      isRequired: attributeData.isRequired || false,
      isFilterable: attributeData.isFilterable !== false,
      sortOrder: attributeData.sortOrder || 0,
      categoryId: attributeData.categoryId || null
    }).returning();

    return newAttribute;
  }

  async getAttributeValues(attributeId: number): Promise<any[]> {
    const values = await db.select({
      id: attributeValues.id,
      attributeId: attributeValues.attributeId,
      value: attributeValues.value,
      colorCode: attributeValues.colorCode,
      sortOrder: attributeValues.sortOrder,
      createdAt: attributeValues.createdAt
    }).from(attributeValues)
      .where(eq(attributeValues.attributeId, attributeId))
      .orderBy(asc(attributeValues.sortOrder));

    return values;
  }
}

export const storage = new DatabaseStorage();
