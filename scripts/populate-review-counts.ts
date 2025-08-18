#!/usr/bin/env tsx
import { db } from '../server/db';
import { products } from '../shared/schema';
import { eq, isNotNull } from 'drizzle-orm';

// Mock Amazon review data for ASINs (this would come from actual Amazon API in production)
const amazonReviewData: Record<string, { rating: number; reviewCount: number }> = {
  'B0CJ2J15TG': { rating: 4.3, reviewCount: 823 },
  'B0DT39NXQW': { rating: 4.1, reviewCount: 156 },
  '0593314921': { rating: 4.5, reviewCount: 2341 },
  'B084ZHK7Y2': { rating: 4.6, reviewCount: 1876 },
  'B08N5WRWNW': { rating: 4.2, reviewCount: 945 },
  'B0B6YRWK4H': { rating: 4.4, reviewCount: 634 },
  'B0D3J5TQZJ': { rating: 4.7, reviewCount: 1299 },
  'B0BDQZ6ZNK': { rating: 4.3, reviewCount: 567 },
  'B0C8X1XZ8R': { rating: 4.5, reviewCount: 789 },
  'B0BL4YVR8P': { rating: 4.2, reviewCount: 423 },
  'B0B7TXJ6K4': { rating: 4.6, reviewCount: 1567 },
  'B07YVX7J8M': { rating: 4.4, reviewCount: 892 },
  'B0BCTQCJ8H': { rating: 4.7, reviewCount: 1234 },
  'B0C5K8M9P1': { rating: 4.3, reviewCount: 678 },
  'B0D9L2N4Q6': { rating: 4.5, reviewCount: 945 },
};

async function populateReviewCounts() {
  console.log('🔍 Fetching products with platform_specific_data...');
  
  try {
    // Get all products with platform_specific_data
    const productsWithData = await db
      .select()
      .from(products)
      .where(isNotNull(products.platformSpecificData));

    console.log(`📊 Found ${productsWithData.length} products with platform data`);

    let updatedCount = 0;

    for (const product of productsWithData) {
      try {
        const platformData = product.platformSpecificData as any;
        
        // Extract ASIN from platform data
        let asin = null;
        if (platformData?.woocommerce?.meta_data?.product_asin) {
          asin = platformData.woocommerce.meta_data.product_asin;
        }
        
        if (asin && amazonReviewData[asin]) {
          const reviewData = amazonReviewData[asin];
          
          await db
            .update(products)
            .set({
              rating: reviewData.rating.toString(),
              reviewCount: reviewData.reviewCount
            })
            .where(eq(products.id, product.id));
          
          console.log(`✅ Updated ${product.name?.substring(0, 50)}... - Rating: ${reviewData.rating}, Reviews: ${reviewData.reviewCount}`);
          updatedCount++;
        } else if (asin) {
          console.log(`⚠️  No review data for ASIN: ${asin} (${product.name?.substring(0, 30)}...)`);
        }
      } catch (error: any) {
        console.error(`❌ Error processing product ${product.id}:`, error.message);
      }
    }

    console.log(`🎉 Successfully updated ${updatedCount} products with review data!`);
    
  } catch (error) {
    console.error('❌ Error populating review counts:', error);
  }
  
  process.exit(0);
}

populateReviewCounts();