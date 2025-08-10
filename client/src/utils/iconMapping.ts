// Icon mapping utility for converting backend icon names to Lucide React components
import {
  Zap, Shirt, Home, Dumbbell, Car, BookOpen, Heart, Baby,
  Crown, Briefcase, Palette, Utensils, Wrench, Luggage,
  Camera, Headphones, Laptop, Smartphone, Scale,
  ShoppingCart, Gift, Sparkles, User, Settings,
  Star, Clock, MapPin, Phone, Mail, Shield, 
  Factory, Gem, Music, PartyPopper, Church, Gamepad2, Layers, Trophy,
  Coffee, PawPrint, Tent, SprayCan, Bike, Flower, Flag, Crosshair, 
  Scissors, Wifi, Droplet, Presentation, Puzzle, Radio, Package, 
  Hammer, PenTool, Activity, Tv, Film, Tablet, DollarSign,
  CreditCard, HelpCircle, Undo, Truck, Clipboard, ShoppingBag
} from 'lucide-react';

// Map of icon names to Lucide React components
export const iconMapping: { [key: string]: any } = {
  // Technology & Electronics
  'zap': Zap,
  'laptop': Laptop,
  'smartphone': Smartphone,
  'camera': Camera,
  'headphones': Headphones,
  
  // Fashion & Apparel
  'shirt': Shirt,
  
  // Home & Garden
  'home': Home,
  
  // Sports & Fitness
  'dumbbell': Dumbbell,
  
  // Automotive
  'car': Car,
  
  // Books & Media
  'book': BookOpen,
  'book-open': BookOpen,
  
  // Health & Beauty & Pet Supplies
  'heart': Heart,
  'paw-print': PawPrint,
  
  // Baby & Kids
  'baby': Baby,
  
  // Jewelry & Accessories
  'trophy': Trophy,
  'gem': Gem,
  
  // Office & Business
  'briefcase': Briefcase,
  
  // Arts & Crafts
  'flame': Palette, // Changed from Flame to more appropriate Palette
  'palette': Palette,
  
  // Food & Beverages
  'utensils': Utensils,
  'coffee': Coffee,
  
  // Tools & Hardware
  'layers': Layers,
  'wrench': Wrench,
  
  // Travel & Luggage
  'backpack': Luggage, // Changed from Backpack to more appropriate Luggage
  'luggage': Luggage,
  'tent': Tent,
  
  // Additional category icons
  'crown': Crown,
  'factory': Factory,
  'music': Music,
  'party-popper': PartyPopper,
  'church': Church,
  
  // Universal Search icons (non-duplicate)
  'credit-card': CreditCard,
  'dollar-sign': DollarSign,
  'help-circle': HelpCircle,
  'undo': Undo,
  'truck': Truck,
  'clipboard': Clipboard,
  'shopping-bag': ShoppingBag,
  'gamepad-2': Gamepad2,
  'gamepad2': Gamepad2, // Handle both naming conventions
  
  // General purpose icons
  'scale': Scale,
  'shopping-cart': ShoppingCart,
  'gift': Gift,
  'sparkles': Sparkles,
  'user': User,
  'settings': Settings,
  'star': Star,
  'clock': Clock,
  'map-pin': MapPin,
  'phone': Phone,
  'mail': Mail,
  'shield': Shield,
  
  // Additional subcategory icons
  'spray-can': SprayCan,
  'bike': Bike,
  'flower': Flower,
  'flag': Flag,
  'crosshair': Crosshair,
  'scissors': Scissors,
  'wifi': Wifi,
  'droplet': Droplet,
  'presentation': Presentation,
  'puzzle': Puzzle,
  'radio': Radio,
  'package': Package,
  'hammer': Hammer,
  'pen-tool': PenTool,
  'activity': Activity,
  'tv': Tv,
  'film': Film,
  'tablet': Tablet,
};

// Function to get icon component by name with fallback
export function getIconByName(iconName: string | null | undefined) {
  if (!iconName || typeof iconName !== 'string') {
    return Layers; // Default fallback icon
  }
  
  // Normalize icon name (lowercase, handle variations)
  const normalizedName = iconName.toLowerCase().trim();
  
  // Direct lookup
  if (iconMapping[normalizedName]) {
    return iconMapping[normalizedName];
  }
  
  // Handle common variations and aliases
  const aliases: { [key: string]: string } = {
    'electronics': 'zap',
    'technology': 'zap',
    'tech': 'zap',
    'fashion': 'shirt',
    'apparel': 'shirt',
    'clothing': 'shirt',
    'garden': 'home',
    'house': 'home',
    'sports': 'dumbbell',
    'fitness': 'dumbbell',
    'exercise': 'dumbbell',
    'automotive': 'car',
    'auto': 'car',
    'vehicle': 'car',
    'books': 'book',
    'media': 'book',
    'reading': 'book',
    'health': 'heart',
    'beauty': 'heart',
    'wellness': 'heart',
    'kids': 'baby',
    'children': 'baby',
    'toys': 'baby',
    'jewelry': 'trophy',
    'accessories': 'trophy',
    'office': 'briefcase',
    'business': 'briefcase',
    'work': 'briefcase',
    'arts': 'flame',
    'crafts': 'flame',
    'creative': 'flame',
    'food': 'utensils',
    'beverages': 'utensils',
    'drinks': 'utensils',
    'tools': 'layers',
    'hardware': 'layers',
    'equipment': 'layers',
    'travel': 'backpack',
    'luggage': 'backpack',
    'bags': 'backpack',
  };
  
  // Check aliases
  if (aliases[normalizedName]) {
    return iconMapping[aliases[normalizedName]] || Layers;
  }
  
  // Fallback to default icon
  return Layers;
}