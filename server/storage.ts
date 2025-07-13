import { users, type User, type InsertUser, type Product } from "@shared/schema";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getProduct(id: string): Promise<Product | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private products: Map<string, Product>;
  currentId: number;

  constructor() {
    this.users = new Map();
    this.products = new Map();
    this.currentId = 1;
    this.initializeProducts();
  }

  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentId++;
    const user: User = { 
      ...insertUser, 
      id,
      role: insertUser.role || "customer",
      firstName: insertUser.firstName || null,
      lastName: insertUser.lastName || null,
      phone: insertUser.phone || null,
      isActive: insertUser.isActive || true,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.users.set(id, user);
    return user;
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  private initializeProducts(): void {
    const mockProducts: Product[] = [
      {
        id: "1",
        name: "Sony WH-1000XM4 Wireless Headphones",
        description: "Industry-leading noise canceling with Dual Noise Sensor technology",
        price: 349.99,
        imageUrl: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&h=500&fit=crop",
        category: "Electronics",
        brand: "Sony",
        rating: "4.5",
        reviewCount: 1234,
        isNew: false,
        isBestseller: true,
        isOnSale: false
      },
      {
        id: "2",
        name: "Apple MacBook Air M2",
        description: "Supercharged by M2 chip with 8-core CPU and 8-core GPU",
        price: "1199.99",
        imageUrl: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&h=500&fit=crop",
        category: "Computers",
        brand: "Apple",
        rating: "4.8",
        reviewCount: 2156,
        isNew: true,
        isBestseller: false,
        isOnSale: false
      },
      {
        id: "3",
        name: "Samsung Galaxy S23 Ultra",
        description: "The ultimate Android smartphone with S Pen and 200MP camera",
        price: "1199.99",
        imageUrl: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500&h=500&fit=crop",
        category: "Smartphones",
        brand: "Samsung",
        rating: 4.6,
        reviewCount: 987,
        isNew: true,
        isBestseller: true,
        isOnSale: false
      },
      {
        id: 4,
        name: "Nike Air Max 270",
        description: "Lifestyle running shoes with Max Air unit for all-day comfort",
        price: 150.00,
        imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop",
        category: "Footwear",
        brand: "Nike",
        rating: 4.3,
        reviewCount: 654,
        isNew: false,
        isBestseller: false,
        isOnSale: true
      },
      {
        id: 5,
        name: "Dell XPS 13 Plus",
        description: "Premium ultrabook with 12th Gen Intel Core processors",
        price: 1299.99,
        imageUrl: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&h=500&fit=crop",
        category: "Computers",
        brand: "Dell",
        rating: 4.4,
        reviewCount: 432,
        isNew: false,
        isBestseller: false,
        isOnSale: false
      },
      {
        id: 6,
        name: "Adidas Ultraboost 22",
        description: "Energy-returning running shoes with Primeknit upper",
        price: 190.00,
        imageUrl: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=500&h=500&fit=crop",
        category: "Footwear",
        brand: "Adidas",
        rating: 4.7,
        reviewCount: 823,
        isNew: true,
        isBestseller: true,
        isOnSale: false
      },
      {
        id: 7,
        name: "Canon EOS R5",
        description: "Professional mirrorless camera with 45MP full-frame sensor",
        price: 3899.99,
        imageUrl: "https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=500&h=500&fit=crop",
        category: "Photography",
        brand: "Canon",
        rating: 4.9,
        reviewCount: 156,
        isNew: false,
        isBestseller: false,
        isOnSale: false
      },
      {
        id: 8,
        name: "Levi's 501 Original Jeans",
        description: "The original straight fit jeans with button fly",
        price: 89.95,
        imageUrl: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&h=500&fit=crop",
        category: "Clothing",
        brand: "Levi's",
        rating: 4.2,
        reviewCount: 2341,
        isNew: false,
        isBestseller: true,
        isOnSale: false
      },
      {
        id: 9,
        name: "Apple Watch Series 9",
        description: "The most advanced Apple Watch with S9 chip and double tap gesture",
        price: 399.99,
        imageUrl: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=500&h=500&fit=crop",
        category: "Wearables",
        brand: "Apple",
        rating: 4.6,
        reviewCount: 1567,
        isNew: true,
        isBestseller: true,
        isOnSale: false
      },
      {
        id: 10,
        name: "Dyson V15 Detect",
        description: "Cordless vacuum with laser dust detection and powerful suction",
        price: 749.99,
        imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=500&fit=crop",
        category: "Home Appliances",
        brand: "Dyson",
        rating: 4.5,
        reviewCount: 789,
        isNew: false,
        isBestseller: false,
        isOnSale: true
      }
    ];

    mockProducts.forEach(product => {
      this.products.set(product.id, product);
    });
  }
}

export const storage = new MemStorage();
