import fetch from 'node-fetch';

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

      const categories = await response.json();
      return categories;
    } catch (error) {
      console.error('Error fetching WooCommerce categories:', error);
      throw error;
    }
  }

  transformToAveenixProduct(wooProduct: WooCommerceProduct): any {
    // Map WooCommerce categories to AVEENIX categories
    const categoryMapping: { [key: string]: string } = {
      'electronics': 'Electronics',
      'fashion': 'Fashion & Apparel',
      'home-garden': 'Home & Garden',
      'health-beauty': 'Health & Beauty',
      'sports': 'Sports & Outdoors',
      'automotive': 'Automotive',
      'books': 'Books & Media',
      'toys': 'Toys & Games',
      'jewelry': 'Jewelry & Accessories',
      'pets': 'Pet Supplies',
    };

    const primaryCategory = wooProduct.categories?.[0]?.slug || 'general';
    const aveenixCategory = categoryMapping[primaryCategory] || 'Electronics';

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
      sourcePlatform: 'woocommerce',
      externalId: wooProduct.id.toString(),
      affiliateUrl: wooProduct.external_url,
      productType: wooProduct.type,
    };
  }

  async importProducts(page: number = 1, perPage: number = 20) {
    try {
      const wooProducts = await this.fetchProducts(page, perPage);
      const aveenixProducts = wooProducts.map(product => this.transformToAveenixProduct(product));
      
      return {
        success: true,
        imported: aveenixProducts.length,
        products: aveenixProducts,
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
        products: [],
      };
    }
  }
}