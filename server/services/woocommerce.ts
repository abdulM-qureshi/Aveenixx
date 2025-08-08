import fetch from 'node-fetch';
import { categoryService } from './categoryService';
import { hybridCategoryMappingService } from './hybridCategoryMappingService';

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
  images: { id: number; src: string; alt: string; name: string }[];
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
  // Enhanced fields available from WooCommerce API
  sku?: string;
  tags: { id: number; name: string; slug: string }[];
  attributes: { id: number; name: string; position: number; visible: boolean; variation: boolean; options: string[] }[];
  dimensions: { length: string; width: string; height: string };
  weight?: string;
  meta_data: { id: number; key: string; value: any }[];
  product_url?: string;
  button_text?: string;
  tax_status: string;
  tax_class: string;
  backorders: string;
  backorders_allowed: boolean;
  backordered: boolean;
  sold_individually: boolean;
  shipping_required: boolean;
  shipping_taxable: boolean;
  shipping_class: string;
  reviews_allowed: boolean;
  upsell_ids: number[];
  cross_sell_ids: number[];
  parent_id: number;
  purchase_note?: string;
  default_attributes: any[];
  variations: number[];
  grouped_products: number[];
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
    // Enhanced category allocation using hybrid mapping service
    let aveenixCategory = 'Uncategorized';
    let categoryConfidenceScore = 0;
    let aiSuggestedCategories = [];
    
    if (wooProduct.categories && wooProduct.categories.length > 0) {
      // Extract WooCommerce category names for classification
      const wooCommerceCategoryNames = wooProduct.categories.map(cat => cat.name);
      
      // Get enhanced classification with multiple suggestions
      const classification = await hybridCategoryMappingService.classifyProductAdvanced(
        wooProduct.name,
        wooProduct.description || wooProduct.short_description,
        wooCommerceCategoryNames,
        'AVEENIX', // Default brand
        parseFloat(wooProduct.price) || parseFloat(wooProduct.regular_price),
        wooProduct.tags?.map(tag => tag.name)
      );

      if (classification.primaryCategory) {
        aveenixCategory = classification.primaryCategory.name;
        categoryConfidenceScore = classification.primaryCategory.confidence;
        
        // Store AI suggestions for review
        aiSuggestedCategories = [
          {
            category: classification.primaryCategory.name,
            confidence: classification.primaryCategory.confidence,
            reason: classification.matchingRules.slice(0, 2).join('; ')
          },
          ...classification.alternativeCategories.map(alt => ({
            category: alt.name,
            confidence: alt.confidence,
            reason: 'Alternative suggestion'
          }))
        ];

        console.log(`[Hybrid Classification] ${wooProduct.name}:`);
        console.log(`  ✓ Primary: ${aveenixCategory} (${categoryConfidenceScore.toFixed(0)}% confidence)`);
        console.log(`  ✓ Processing time: ${classification.processingTime}ms`);
        console.log(`  ${classification.requiresReview ? '⚠️' : '✅'} ${classification.requiresReview ? 'Requires manual review' : 'Auto-approved'}`);
      }
      
      // Fallback: try existing platform mapping
      if (aveenixCategory === 'Uncategorized') {
        const primaryWooCategory = wooProduct.categories[0];
        const masterCategory = await categoryService.findMasterCategoryFromPlatform(
          'woocommerce',
          primaryWooCategory.id.toString(),
          primaryWooCategory.name
        );
        
        if (masterCategory) {
          aveenixCategory = masterCategory.name;
          categoryConfidenceScore = 50; // Moderate confidence for direct mapping
        }
      }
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

    // Extract image gallery - capture multiple images
    const imageGallery = wooProduct.images?.map(img => ({
      id: img.id,
      src: img.src,
      alt: img.alt || wooProduct.name,
      name: img.name || ''
    })) || [];

    // Extract product tags
    const productTags = wooProduct.tags?.map(tag => tag.name) || [];

    // Extract product attributes for detailed specifications
    const productAttributes = wooProduct.attributes?.map(attr => ({
      id: attr.id,
      name: attr.name,
      options: attr.options,
      visible: attr.visible,
      variation: attr.variation,
      position: attr.position
    })) || [];

    // Extract dimensions and weight
    const dimensions = wooProduct.dimensions ? {
      length: wooProduct.dimensions.length || '',
      width: wooProduct.dimensions.width || '',
      height: wooProduct.dimensions.height || ''
    } : null;

    // Extract meta data for additional product information
    const metaData = wooProduct.meta_data?.reduce((acc, meta) => {
      if (meta.key && meta.value) {
        acc[meta.key] = meta.value;
      }
      return acc;
    }, {} as Record<string, any>) || {};

    // Build platform-specific data to preserve all WooCommerce fields
    const platformSpecificData = {
      woocommerce: {
        slug: wooProduct.slug,
        type: wooProduct.type,
        virtual: wooProduct.virtual,
        downloadable: wooProduct.downloadable,
        manage_stock: wooProduct.manage_stock,
        tax_status: wooProduct.tax_status,
        tax_class: wooProduct.tax_class,
        backorders: wooProduct.backorders,
        backorders_allowed: wooProduct.backorders_allowed,
        backordered: wooProduct.backordered,
        sold_individually: wooProduct.sold_individually,
        shipping_required: wooProduct.shipping_required,
        shipping_taxable: wooProduct.shipping_taxable,
        shipping_class: wooProduct.shipping_class,
        reviews_allowed: wooProduct.reviews_allowed,
        upsell_ids: wooProduct.upsell_ids || [],
        cross_sell_ids: wooProduct.cross_sell_ids || [],
        parent_id: wooProduct.parent_id,
        purchase_note: wooProduct.purchase_note,
        default_attributes: wooProduct.default_attributes || [],
        variations: wooProduct.variations || [],
        grouped_products: wooProduct.grouped_products || [],
        button_text: wooProduct.button_text,
        product_url: wooProduct.product_url,
        image_gallery: imageGallery,
        attributes: productAttributes,
        dimensions: dimensions,
        weight: wooProduct.weight,
        meta_data: metaData,
        short_description: wooProduct.short_description
      }
    };

    const transformedProduct = {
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
      
      // Enhanced fields from WooCommerce API
      sku: wooProduct.sku || '',
      productTags: productTags,
      platformSpecificData: platformSpecificData,
      
      // Additional product identity fields
      productCode: wooProduct.sku || `WOO-${wooProduct.id}`, // Use SKU as product code or generate one
      barcode: metaData._barcode || metaData.barcode || '', // Check meta data for barcode
      reference: `WOO-REF-${wooProduct.id}`, // Generate reference
      manufacturer: 'AVEENIX', // Set manufacturer
      seoField: wooProduct.name.toLowerCase().replace(/\s+/g, '-'), // Generate SEO field
      notes: `Imported from WooCommerce on ${new Date().toISOString()}`,

      // AI Category Classification Results
      aiSuggestedCategories: aiSuggestedCategories,
      categoryConfidenceScore: categoryConfidenceScore
    };

    // Debug logging to track what's being transformed
    console.log(`[WooCommerce Transform] Product ${wooProduct.id}:`);
    console.log(`  - Name: ${wooProduct.name}`);
    console.log(`  - SKU: "${wooProduct.sku || '(empty)'}"`);
    console.log(`  - Tags: ${wooProduct.tags?.length || 0} tags`);
    console.log(`  - Images: ${wooProduct.images?.length || 0} images`);
    console.log(`  - Attributes: ${wooProduct.attributes?.length || 0} attributes`);
    console.log(`  - Weight: "${wooProduct.weight || '(empty)'}"`);
    console.log(`  - Platform Data Keys: ${Object.keys(platformSpecificData.woocommerce).length} keys`);
    console.log(`  - Product Tags Array: [${productTags.join(', ')}]`);
    console.log(`  - Transformed productTags:`, JSON.stringify(transformedProduct.productTags));
    console.log(`  - Transformed platformSpecificData exists:`, !!transformedProduct.platformSpecificData);

    return transformedProduct;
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
                  // Enhanced WooCommerce fields
                  sku: product.sku,
                  productTags: product.productTags,
                  platformSpecificData: product.platformSpecificData,
                  productCode: product.productCode,
                  barcode: product.barcode,
                  reference: product.reference,
                  manufacturer: product.manufacturer,
                  seoField: product.seoField,
                  notes: product.notes,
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