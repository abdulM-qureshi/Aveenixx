import { Router } from "express";
import { categoryService } from "../services/categoryService";
import { insertEnhancedCategorySchema, insertCategoryMappingSchema, insertCategoryAttributeSchema } from "@shared/schema";
import { z } from "zod";

const router = Router();

// Get all categories (hierarchical)
router.get("/", async (req, res) => {
  try {
    const categories = await categoryService.getAllCategories();
    res.json(categories);
  } catch (error) {
    console.error("Error fetching categories:", error);
    res.status(500).json({ error: "Failed to fetch categories" });
  }
});

// Get category statistics
router.get("/stats", async (req, res) => {
  try {
    const stats = await categoryService.getCategoryStats();
    res.json(stats);
  } catch (error) {
    console.error("Error fetching category stats:", error);
    res.status(500).json({ error: "Failed to fetch category statistics" });
  }
});

// Get featured categories
router.get("/featured", async (req, res) => {
  try {
    const categories = await categoryService.getFeaturedCategories();
    res.json(categories);
  } catch (error) {
    console.error("Error fetching featured categories:", error);
    res.status(500).json({ error: "Failed to fetch featured categories" });
  }
});

// Get hot categories
router.get("/hot", async (req, res) => {
  try {
    const categories = await categoryService.getHotCategories();
    res.json(categories);
  } catch (error) {
    console.error("Error fetching hot categories:", error);
    res.status(500).json({ error: "Failed to fetch hot categories" });
  }
});

// Search categories
router.get("/search", async (req, res) => {
  try {
    const { q: query, limit = "20" } = req.query;
    
    if (!query || typeof query !== "string") {
      return res.status(400).json({ error: "Query parameter 'q' is required" });
    }
    
    const categories = await categoryService.searchCategories(query, parseInt(limit as string));
    res.json(categories);
  } catch (error) {
    console.error("Error searching categories:", error);
    res.status(500).json({ error: "Failed to search categories" });
  }
});

// Get categories by level
router.get("/level/:level", async (req, res) => {
  try {
    const { level } = req.params;
    const levelNum = parseInt(level);
    
    if (isNaN(levelNum) || levelNum < 1) {
      return res.status(400).json({ error: "Invalid level parameter" });
    }
    
    const categories = await categoryService.getCategoriesByLevel(levelNum);
    res.json(categories);
  } catch (error) {
    console.error("Error fetching categories by level:", error);
    res.status(500).json({ error: "Failed to fetch categories by level" });
  }
});

// Get category by slug
router.get("/slug/:slug", async (req, res) => {
  try {
    const { slug } = req.params;
    const category = await categoryService.getCategoryBySlug(slug);
    
    if (!category) {
      return res.status(404).json({ error: "Category not found" });
    }
    
    res.json(category);
  } catch (error) {
    console.error("Error fetching category by slug:", error);
    res.status(500).json({ error: "Failed to fetch category" });
  }
});

// Get category by ID
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const categoryId = parseInt(id);
    
    if (isNaN(categoryId)) {
      return res.status(400).json({ error: "Invalid category ID" });
    }
    
    const category = await categoryService.getCategoryById(categoryId);
    
    if (!category) {
      return res.status(404).json({ error: "Category not found" });
    }
    
    res.json(category);
  } catch (error) {
    console.error("Error fetching category:", error);
    res.status(500).json({ error: "Failed to fetch category" });
  }
});

// Get platform mappings for category
router.get("/:id/mappings", async (req, res) => {
  try {
    const { id } = req.params;
    const { platform } = req.query;
    const categoryId = parseInt(id);
    
    if (isNaN(categoryId)) {
      return res.status(400).json({ error: "Invalid category ID" });
    }
    
    const mappings = await categoryService.getPlatformMappings(
      categoryId, 
      platform as string | undefined
    );
    res.json(mappings);
  } catch (error) {
    console.error("Error fetching category mappings:", error);
    res.status(500).json({ error: "Failed to fetch category mappings" });
  }
});

// Create new category
router.post("/", async (req, res) => {
  try {
    const categoryData = insertEnhancedCategorySchema.parse(req.body);
    const category = await categoryService.createCategory(categoryData);
    res.status(201).json(category);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: "Invalid category data", details: error.errors });
    }
    console.error("Error creating category:", error);
    res.status(500).json({ error: "Failed to create category" });
  }
});

// Update category
router.patch("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const categoryId = parseInt(id);
    
    if (isNaN(categoryId)) {
      return res.status(400).json({ error: "Invalid category ID" });
    }
    
    const updates = insertEnhancedCategorySchema.partial().parse(req.body);
    const category = await categoryService.updateCategory(categoryId, updates);
    
    if (!category) {
      return res.status(404).json({ error: "Category not found" });
    }
    
    res.json(category);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: "Invalid update data", details: error.errors });
    }
    console.error("Error updating category:", error);
    res.status(500).json({ error: "Failed to update category" });
  }
});

// Delete category
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const categoryId = parseInt(id);
    
    if (isNaN(categoryId)) {
      return res.status(400).json({ error: "Invalid category ID" });
    }
    
    const success = await categoryService.deleteCategory(categoryId);
    
    if (!success) {
      return res.status(404).json({ error: "Category not found" });
    }
    
    res.json({ message: "Category deleted successfully" });
  } catch (error) {
    if (error instanceof Error) {
      return res.status(400).json({ error: error.message });
    }
    console.error("Error deleting category:", error);
    res.status(500).json({ error: "Failed to delete category" });
  }
});

// Update product counts for all categories
router.post("/update-counts", async (req, res) => {
  try {
    await categoryService.updateProductCounts();
    res.json({ message: "Product counts updated successfully" });
  } catch (error) {
    console.error("Error updating product counts:", error);
    res.status(500).json({ error: "Failed to update product counts" });
  }
});

export default router;