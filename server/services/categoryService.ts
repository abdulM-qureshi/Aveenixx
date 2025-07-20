import { db } from "../db";
import { categories, categoryMappings, categoryAttributes } from "@shared/schema";
import { eq, like, and, or, desc, asc, count, sql } from "drizzle-orm";
import type { 
  EnhancedCategory, 
  InsertEnhancedCategory,
  CategoryWithChildren,
  CategoryWithMappings,
  CategoryMapping,
  CategoryAttribute 
} from "@shared/schema";

export class CategoryService {
  // Get all categories with hierarchical structure
  async getAllCategories(): Promise<CategoryWithChildren[]> {
    const allCategories = await db.select().from(categories).orderBy(asc(categories.level), asc(categories.sortOrder));
    
    return this.buildCategoryTree(allCategories);
  }

  // Get category by ID with children and mappings
  async getCategoryById(id: number): Promise<CategoryWithMappings | null> {
    const [category] = await db.select().from(categories).where(eq(categories.id, id));
    if (!category) return null;

    const [mappings, attributes] = await Promise.all([
      db.select().from(categoryMappings).where(eq(categoryMappings.aveenixCategoryId, id)),
      db.select().from(categoryAttributes).where(eq(categoryAttributes.categoryId, id))
    ]);

    return {
      ...category,
      mappings,
      attributes
    };
  }

  // Get category by slug
  async getCategoryBySlug(slug: string): Promise<CategoryWithMappings | null> {
    const [category] = await db.select().from(categories).where(eq(categories.slug, slug));
    if (!category) return null;

    return this.getCategoryById(category.id);
  }

  // Search categories
  async searchCategories(query: string, limit = 20): Promise<EnhancedCategory[]> {
    return await db.select()
      .from(categories)
      .where(
        or(
          like(categories.name, `%${query}%`),
          like(categories.description, `%${query}%`),
          like(categories.seoKeywords, `%${query}%`)
        )
      )
      .limit(limit);
  }

  // Get featured categories
  async getFeaturedCategories(): Promise<EnhancedCategory[]> {
    return await db.select()
      .from(categories)
      .where(eq(categories.isFeatured, true))
      .orderBy(desc(categories.productCount));
  }

  // Get hot categories
  async getHotCategories(): Promise<EnhancedCategory[]> {
    return await db.select()
      .from(categories)
      .where(eq(categories.isHot, true))
      .orderBy(desc(categories.productCount));
  }

  // Get categories by level
  async getCategoriesByLevel(level: number): Promise<EnhancedCategory[]> {
    return await db.select()
      .from(categories)
      .where(eq(categories.level, level))
      .orderBy(asc(categories.sortOrder));
  }

  // Get platform mappings for category
  async getPlatformMappings(categoryId: number, platform?: string): Promise<CategoryMapping[]> {
    const query = db.select().from(categoryMappings).where(eq(categoryMappings.aveenixCategoryId, categoryId));
    
    if (platform) {
      query.where(and(eq(categoryMappings.aveenixCategoryId, categoryId), eq(categoryMappings.platform, platform)));
    }
    
    return await query;
  }

  // Create category
  async createCategory(categoryData: InsertEnhancedCategory): Promise<EnhancedCategory> {
    const [newCategory] = await db.insert(categories).values(categoryData).returning();
    return newCategory;
  }

  // Update category
  async updateCategory(id: number, updates: Partial<InsertEnhancedCategory>): Promise<EnhancedCategory | null> {
    const [updatedCategory] = await db.update(categories)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(categories.id, id))
      .returning();
    
    return updatedCategory || null;
  }

  // Delete category
  async deleteCategory(id: number): Promise<boolean> {
    // First check if category has children
    const children = await db.select().from(categories).where(eq(categories.parentId, id));
    if (children.length > 0) {
      throw new Error("Cannot delete category with subcategories");
    }

    const result = await db.delete(categories).where(eq(categories.id, id));
    return result.rowCount ? result.rowCount > 0 : false;
  }

  // Get category statistics
  async getCategoryStats(): Promise<{
    totalCategories: number;
    mainCategories: number;
    subcategories: number;
    activeCategories: number;
    hotCategories: number;
    featuredCategories: number;
  }> {
    const [stats] = await db.select({
      totalCategories: count(),
      mainCategories: sql<number>`COUNT(CASE WHEN level = 1 THEN 1 END)`,
      subcategories: sql<number>`COUNT(CASE WHEN level > 1 THEN 1 END)`,
      activeCategories: sql<number>`COUNT(CASE WHEN is_active = true THEN 1 END)`,
      hotCategories: sql<number>`COUNT(CASE WHEN is_hot = true THEN 1 END)`,
      featuredCategories: sql<number>`COUNT(CASE WHEN is_featured = true THEN 1 END)`
    }).from(categories);

    return stats;
  }

  // Build hierarchical category tree
  private buildCategoryTree(categories: EnhancedCategory[]): CategoryWithChildren[] {
    const categoryMap = new Map<number, CategoryWithChildren>();
    const rootCategories: CategoryWithChildren[] = [];

    // First pass: create map of all categories
    categories.forEach(category => {
      categoryMap.set(category.id, { ...category, children: [] });
    });

    // Second pass: build tree structure
    categories.forEach(category => {
      const categoryWithChildren = categoryMap.get(category.id)!;
      
      if (category.parentId) {
        const parent = categoryMap.get(category.parentId);
        if (parent) {
          parent.children!.push(categoryWithChildren);
        }
      } else {
        rootCategories.push(categoryWithChildren);
      }
    });

    return rootCategories;
  }

  // Update product counts for categories
  async updateProductCounts(): Promise<void> {
    await db.execute(sql`
      UPDATE categories 
      SET product_count = (
        SELECT COUNT(*) 
        FROM products 
        WHERE products.category = categories.name
      )
    `);
  }
}

export const categoryService = new CategoryService();