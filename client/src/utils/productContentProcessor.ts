/**
 * Product Content Processor
 * Intelligently extracts and organizes product information from imported text
 */

export interface ProcessedProductContent {
  cleanDescription: string;
  specifications: { [key: string]: string };
  features: string[];
  images: string[];
  videos: string[];
  reviewSummary?: {
    averageRating?: number;
    totalReviews?: number;
    highlights?: string[];
  };
  shippingInfo?: {
    dimensions?: string;
    weight?: string;
    origin?: string;
  };
}

export class ProductContentProcessor {
  
  /**
   * Main processing function that extracts all relevant information
   */
  static processProductContent(rawDescription: string): ProcessedProductContent {
    const cleanDescription = this.extractCleanDescription(rawDescription);
    const specifications = this.extractSpecifications(rawDescription);
    const features = this.extractFeatures(rawDescription);
    const images = this.extractImages(rawDescription);
    const videos = this.extractVideos(rawDescription);
    const reviewSummary = this.extractReviewSummary(rawDescription);
    const shippingInfo = this.extractShippingInfo(rawDescription);

    return {
      cleanDescription,
      specifications,
      features,
      images,
      videos,
      reviewSummary,
      shippingInfo
    };
  }

  /**
   * Extract a clean, readable product description
   */
  private static extractCleanDescription(text: string): string {
    // Remove repetitive video text
    const videoPattern = /The video showcases.*?video Merchant Video/gi;
    let cleanText = text.replace(videoPattern, '');
    
    // Remove repetitive "JUST BUY IT!" and similar marketing text
    cleanText = cleanText.replace(/JUST BUY IT！?/gi, '');
    
    // Extract brand description and main product info
    const brandMatch = text.match(/Product Description ([A-Z]+).*?(?=The video|video|$)/i);
    const productInfoMatch = text.match(/([A-Z]+ Men's.*?Set).*?(?=The video|video|You can wear|$)/i);
    
    let description = '';
    
    // Add brand information
    if (brandMatch) {
      const brandInfo = brandMatch[1];
      description += this.cleanSentence(brandInfo) + '\n\n';
    }
    
    // Add main product description
    if (productInfoMatch) {
      description += this.cleanSentence(productInfoMatch[1]) + '\n\n';
    }
    
    // Extract key features and benefits
    const features = this.extractKeyBenefits(text);
    if (features.length > 0) {
      description += 'Key Features:\n' + features.map(f => `• ${f}`).join('\n');
    }
    
    // Limit to reasonable length (200-400 words)
    return this.limitWordCount(description, 400);
  }

  /**
   * Extract product specifications
   */
  private static extractSpecifications(text: string): { [key: string]: string } {
    const specs: { [key: string]: string } = {};
    
    // Extract material information
    const materialMatch = text.match(/(\d+%\s*\w+(?:,\s*\d+%\s*\w+)*)/g);
    if (materialMatch && materialMatch.length > 0) {
      specs['Material'] = materialMatch[0];
    }
    
    // Extract style information
    if (text.toLowerCase().includes('cuban collar')) {
      specs['Collar Type'] = 'Cuban Collar';
    }
    
    if (text.toLowerCase().includes('long sleeve')) {
      specs['Sleeve Length'] = 'Long Sleeve';
    }
    
    if (text.toLowerCase().includes('drawstring')) {
      specs['Pant Style'] = 'Drawstring';
    }
    
    // Extract set composition
    if (text.includes('shirt and') && text.includes('pants')) {
      specs['Set Includes'] = 'Shirt and Pants';
    }
    
    // Extract occasion/style
    if (text.toLowerCase().includes('beach')) {
      specs['Ideal For'] = 'Beach, Vacation, Casual Wear';
    }
    
    // Extract care instructions if available
    const careMatch = text.match(/care.*?(?=\.|$)/i);
    if (careMatch) {
      specs['Care Instructions'] = this.cleanSentence(careMatch[0]);
    }
    
    return specs;
  }

  /**
   * Extract product features as bullet points
   */
  private static extractFeatures(text: string): string[] {
    const features: string[] = [];
    
    if (text.toLowerCase().includes('lightweight')) {
      features.push('Lightweight and breathable fabric');
    }
    
    if (text.toLowerCase().includes('comfortable')) {
      features.push('Comfortable fit for all-day wear');
    }
    
    if (text.toLowerCase().includes('versatile') || text.includes('wear them separately')) {
      features.push('Versatile pieces can be worn separately');
    }
    
    if (text.toLowerCase().includes('stylish') || text.toLowerCase().includes('elegant')) {
      features.push('Stylish and sophisticated design');
    }
    
    if (text.toLowerCase().includes('retro') || text.includes('1960s')) {
      features.push('Retro 1960s inspired design');
    }
    
    return features;
  }

  /**
   * Extract image URLs from text
   */
  private static extractImages(text: string): string[] {
    const imagePattern = /https?:\/\/[^\s]+\.(?:jpg|jpeg|png|gif|webp)/gi;
    return text.match(imagePattern) || [];
  }

  /**
   * Extract video URLs from text
   */
  private static extractVideos(text: string): string[] {
    const videoPattern = /https?:\/\/[^\s]+\.(?:mp4|webm|ogg|avi)/gi;
    return text.match(videoPattern) || [];
  }

  /**
   * Extract review summary information
   */
  private static extractReviewSummary(text: string): ProcessedProductContent['reviewSummary'] {
    const ratingMatch = text.match(/(\d+\.?\d*)\s*out of\s*(\d+)\s*stars?\s*(\d+(?:,\d+)*)/i);
    
    if (ratingMatch) {
      return {
        averageRating: parseFloat(ratingMatch[1]),
        totalReviews: parseInt(ratingMatch[3].replace(/,/g, ''))
      };
    }
    
    return undefined;
  }

  /**
   * Extract shipping and product info
   */
  private static extractShippingInfo(text: string): ProcessedProductContent['shippingInfo'] {
    const info: ProcessedProductContent['shippingInfo'] = {};
    
    // Extract size chart reference
    if (text.toLowerCase().includes('size chart')) {
      info.dimensions = 'See size chart for measurements';
    }
    
    return Object.keys(info).length > 0 ? info : undefined;
  }

  /**
   * Helper: Extract key benefits from text
   */
  private static extractKeyBenefits(text: string): string[] {
    const benefits: string[] = [];
    
    const benefitPatterns = [
      /breathable and comfortable/i,
      /ideal for.*?(?=\.|$)/i,
      /perfect.*?(?=\.|$)/i,
      /lightweight.*?(?=\.|$)/i
    ];
    
    benefitPatterns.forEach(pattern => {
      const match = text.match(pattern);
      if (match) {
        benefits.push(this.cleanSentence(match[0]));
      }
    });
    
    return benefits;
  }

  /**
   * Helper: Clean and format sentences
   */
  private static cleanSentence(sentence: string): string {
    return sentence
      .replace(/\s+/g, ' ')
      .replace(/[.]{2,}/g, '.')
      .trim()
      .replace(/^[a-z]/, char => char.toUpperCase());
  }

  /**
   * Helper: Limit word count while preserving readability
   */
  private static limitWordCount(text: string, maxWords: number): string {
    const words = text.split(/\s+/);
    if (words.length <= maxWords) return text;
    
    // Find the last complete sentence within word limit
    const truncated = words.slice(0, maxWords).join(' ');
    const lastPeriod = truncated.lastIndexOf('.');
    
    if (lastPeriod > truncated.length * 0.7) {
      return truncated.substring(0, lastPeriod + 1);
    }
    
    return truncated + '...';
  }
}