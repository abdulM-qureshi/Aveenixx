import fetch from 'node-fetch';
import { categoryService } from './categoryService';

interface WooCommerceProduct {
  id: number;
  name: string;
  slug: string;
  description: string;
  short_description: string;
  price: string;
  regular_price: string;
  sale_price: string;
  categories: { id: number; name: string; slug: string }[];
  images: { src: string; alt: string }[];
  stock_status: string;
  stock_quantity: number | null;
  rating_count: number;
  average_rating: string;
  external_url?: string;
  type: string;
  status: string;
  virtual?: boolean;
  downloadable?: boolean;
  manage_stock?: boolean;
}

export class WooCommerceService {
  private baseUrl: string;
  private consumerKey: string;
  private consumerSecret: string;

  constructor() {
    this.baseUrl = process.env.WOO_BASE_URL || 'https://aveenixx.com';
    this.consumerKey = process.env.WOO_CONSUMER_KEY || 'ck_909bf587a6681c7b1f96bb10901ff823ccb0be17';
    this.consumerSecret = process.env.WOO_CONSUMER_SECRET || 'cs_f1ec6456ac6ffb6872ad8888e9e4440b27eaf6ec';
  }

  private getAuthHeader(): string {
    const credentials = Buffer.from(`${this.consumerKey}:${this.consumerSecret}`).toString('base64');
    return `Basic ${credentials}`;
  }

  async fetchProducts(page: number = 1, perPage: number = 20): Promise<WooCommerceProduct[]> {
    try {
      const url = `${this.baseUrl}/wp-json/wc/v3/products?page=${page}&per_page=${perPage}&status=publish`;
      
      const response = await fetch(url, {
        headers: {
          'Authorization': this.getAuthHeader(),
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`WooCommerce API error: ${response.status} ${response.statusText}`);
      }

      const products = await response.json() as WooCommerceProduct[];
      return products;
    } catch (error) {
      console.error('Error fetching WooCommerce products:', error);
      throw error;
    }
  }

  async fetchCategories(): Promise<{ id: number; name: string; slug: string; count: number }[]> {
    try {
      const url = `${this.baseUrl}/wp-json/wc/v3/products/categories?per_page=100`;
      
      const response = await fetch(url, {
        headers: {
          'Authorization': this.getAuthHeader(),
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`WooCommerce API error: ${response.status} ${response.statusText}`);
      }

      const categories = await response.json() as { id: number; name: string; slug: string; count: number }[];
      return categories;
    } catch (error) {
      console.error('Error fetching WooCommerce categories:', error);
      throw error;
    }
  }

  async transformToAveenixProduct(wooProduct: WooCommerceProduct): Promise<any> {
    // First, try to find master category from platform category mapping
    let aveenixCategory = 'Uncategorized';
    
    if (wooProduct.categories && wooProduct.categories.length > 0) {
      const primaryWooCategory = wooProduct.categories[0];
      
      // Try to find existing platform mapping
      const masterCategory = await categoryService.findMasterCategoryFromPlatform(
        'woocommerce',
        primaryWooCategory.id.toString(),
        primaryWooCategory.name
      );
      
      if (masterCategory) {
        aveenixCategory = masterCategory.name;
      } else {
        // Use smart classification if no mapping exists
        const classification = await categoryService.classifyProduct(
          wooProduct.name,
          wooProduct.description || wooProduct.short_description,
          'AVEENIX', // Default brand
          parseFloat(wooProduct.price) || parseFloat(wooProduct.regular_price) || 0
        );
        
        aveenixCategory = classification.categoryName;
        
        // Create platform mapping for future use
        if (classification.categoryId && classification.confidence > 70) {
          await categoryService.createPlatformMapping(
            classification.categoryId,
            'woocommerce',
            primaryWooCategory.id.toString(),
            primaryWooCategory.name,
            primaryWooCategory.slug,
            classification.confidence,
            true // auto-generated
          );
        }
      }
    } else {
      // No WooCommerce categories - use smart classification only
      const classification = await categoryService.classifyProduct(
        wooProduct.name,
        wooProduct.description || wooProduct.short_description,
        'AVEENIX',
        parseFloat(wooProduct.price) || parseFloat(wooProduct.regular_price) || 0
      );
      
      aveenixCategory = classification.categoryName;
    }

    // Auto-detect product type based on WooCommerce product characteristics
    const detectProductType = (product: WooCommerceProduct): string => {
      // External/Affiliate products - redirect to external URL for purchase
      if (product.type === 'external' || product.external_url) {
        return 'affiliate';
      }
      
      // Virtual products (downloadable, no shipping) - digital products
      if (product.virtual || product.downloadable) {
        return 'digital';
      }
      
      // Grouped products or variable products - could be multivendor
      if (product.type === 'grouped' || product.type === 'variable') {
        return 'multivendor';
      }
      
      // Simple products with stock management - physical inventory
      if (product.type === 'simple' && product.manage_stock && (product.stock_quantity || 0) > 0) {
        return 'physical';
      }
      
      // Products without stock management but not external - likely dropship
      if (product.type === 'simple' && !product.manage_stock && !product.external_url) {
        return 'dropship';
      }
      
      // Default to affiliate for external products, physical for others
      return product.external_url ? 'affiliate' : 'physical';
    };

    const detectedProductType = detectProductType(wooProduct);

    return {
      id: `woo-${wooProduct.id}`,
      name: wooProduct.name,
      description: wooProduct.description || wooProduct.short_description,
      price: parseFloat(wooProduct.price) || parseFloat(wooProduct.regular_price) || 0,
      originalPrice: parseFloat(wooProduct.regular_price) || parseFloat(wooProduct.price) || 0,
      category: aveenixCategory,
      brand: 'AVEENIX',
      imageUrl: wooProduct.images?.[0]?.src || '/placeholder-image.jpg',
      rating: parseFloat(wooProduct.average_rating) || 4.5,
      reviewCount: wooProduct.rating_count || 0,
      isNew: false,
      isBestseller: wooProduct.rating_count > 50,
      isOnSale: !!wooProduct.sale_price,
      discountPercentage: wooProduct.sale_price ? 
        Math.round(((parseFloat(wooProduct.regular_price) - parseFloat(wooProduct.sale_price)) / parseFloat(wooProduct.regular_price)) * 100) : 0,
      stockStatus: wooProduct.stock_status === 'instock' ? 'in_stock' : 'out_of_stock',
      stockQuantity: wooProduct.stock_quantity || 0,
      isInStock: wooProduct.stock_status === 'instock',
      sourcePlatform: 'woocommerce',
      externalId: wooProduct.id.toString(),
      affiliateUrl: wooProduct.external_url || '',
      productType: detectedProductType,
      approvalStatus: 'pending',
      createdAt: new Date(),
      updatedAt: new Date(),
    };
  }

  async importProducts(page: number = 1, perPage: number = 20, saveToDatabase: boolean = true) {
    try {
      const wooProducts = await this.fetchProducts(page, perPage);
      const aveenixProducts = await Promise.all(
        wooProducts.map(product => this.transformToAveenixProduct(product))
      );
      
      let savedProducts = [];
      if (saveToDatabase && aveenixProducts.length > 0) {
        // Import the db connection
        const { db } = await import('../db');
        const { products } = await import('@shared/schema');
        const { eq } = await import('drizzle-orm');
        
        // Save products to database
        for (const product of aveenixProducts) {
          try {
            // Check if product already exists by externalId
            const existingProduct = await db.select()
              .from(products)
              .where(eq(products.externalId, product.externalId))
              .limit(1);
            
            if (existingProduct.length > 0) {
              // Update existing product but preserve approval status
              const updatedProduct = await db.update(products)
                .set({
                  name: product.name,
                  description: product.description,
                  price: product.price,
                  originalPrice: product.originalPrice,
                  category: product.category,
                  brand: product.brand,
                  imageUrl: product.imageUrl,
                  rating: product.rating,
                  reviewCount: product.reviewCount,
                  isNew: product.isNew,
                  isBestseller: product.isBestseller,
                  isOnSale: product.isOnSale,
                  discountPercentage: product.discountPercentage,
                  stockQuantity: product.stockQuantity,
                  isInStock: product.isInStock,
                  affiliateUrl: product.affiliateUrl,
                  lastSyncedAt: new Date(),
                  updatedAt: new Date(),
                  // Don't update approval status for existing products
                })
                .where(eq(products.externalId, product.externalId))
                .returning();
              
              savedProducts.push(updatedProduct[0]);
            } else {
              // Create new product
              const newProduct = await db.insert(products)
                .values(product)
                .returning();
              
              savedProducts.push(newProduct[0]);
            }
          } catch (dbError) {
            console.error(`Error saving product ${product.name}:`, dbError);
          }
        }
      }
      
      return {
        success: true,
        imported: aveenixProducts.length,
        saved: savedProducts.length,
        products: saveToDatabase ? savedProducts : aveenixProducts,
        page,
        perPage,
        hasMore: wooProducts.length === perPage,
      };
    } catch (error) {
      console.error('Error importing WooCommerce products:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
        imported: 0,
        saved: 0,
        products: [],
      };
    }
  }
}