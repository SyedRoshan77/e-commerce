export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  category: string;
  vendor: string;
  rating: number;
  reviewCount: number;
  description: string;
  features: string[];
  inStock: boolean;
  badge?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  productCount: number;
}

export const categories: Category[] = [
  { id: "1", name: "Electronics", slug: "electronics", icon: "💻", productCount: 245 },
  { id: "2", name: "Fashion", slug: "fashion", icon: "👗", productCount: 532 },
  { id: "3", name: "Home & Living", slug: "home-living", icon: "🏠", productCount: 178 },
  { id: "4", name: "Sports", slug: "sports", icon: "⚽", productCount: 94 },
  { id: "5", name: "Books", slug: "books", icon: "📚", productCount: 312 },
  { id: "6", name: "Beauty", slug: "beauty", icon: "✨", productCount: 167 },
  { id: "7", name: "Toys", slug: "toys", icon: "🎮", productCount: 89 },
  { id: "8", name: "Automotive", slug: "automotive", icon: "🚗", productCount: 56 },
];

export const products: Product[] = [
  {
    id: "1",
    name: "Wireless Noise-Canceling Headphones",
    slug: "wireless-noise-canceling-headphones",
    price: 249.99,
    originalPrice: 349.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80",
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&q=80",
      "https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=800&q=80",
    ],
    category: "Electronics",
    vendor: "AudioTech Pro",
    rating: 4.8,
    reviewCount: 1243,
    description: "Experience premium sound quality with active noise cancellation. These wireless headphones deliver crystal-clear audio with deep bass response, perfect for music lovers and professionals alike.",
    features: ["40-hour battery life", "Active noise cancellation", "Bluetooth 5.2", "Foldable design", "Built-in microphone"],
    inStock: true,
    badge: "Best Seller",
  },
  {
    id: "2",
    name: "Premium Leather Laptop Bag",
    slug: "premium-leather-laptop-bag",
    price: 129.99,
    originalPrice: 189.99,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80",
    images: ["https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80"],
    category: "Fashion",
    vendor: "UrbanCraft",
    rating: 4.6,
    reviewCount: 567,
    description: "Handcrafted genuine leather laptop bag with multiple compartments. Fits up to 15.6\" laptops with elegant styling.",
    features: ["Genuine leather", "Padded laptop compartment", "Multiple pockets", "Adjustable strap", "Water-resistant"],
    inStock: true,
    badge: "New",
  },
  {
    id: "3",
    name: "Smart Fitness Watch Pro",
    slug: "smart-fitness-watch-pro",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80",
    images: ["https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80"],
    category: "Electronics",
    vendor: "FitGear",
    rating: 4.5,
    reviewCount: 892,
    description: "Advanced fitness tracking with heart rate monitoring, GPS, and 50+ workout modes. Stay connected with smart notifications.",
    features: ["Heart rate monitor", "Built-in GPS", "7-day battery", "Water resistant 50m", "AMOLED display"],
    inStock: true,
  },
  {
    id: "4",
    name: "Organic Skincare Set",
    slug: "organic-skincare-set",
    price: 79.99,
    originalPrice: 119.99,
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=500&q=80",
    images: ["https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&q=80"],
    category: "Beauty",
    vendor: "NatureGlow",
    rating: 4.7,
    reviewCount: 324,
    description: "Complete organic skincare routine with cleanser, toner, serum, and moisturizer. Made with 100% natural ingredients.",
    features: ["100% organic", "Cruelty-free", "Paraben-free", "Suitable for all skin types", "Eco-friendly packaging"],
    inStock: true,
    badge: "Sale",
  },
  {
    id: "5",
    name: "Minimalist Desk Lamp",
    slug: "minimalist-desk-lamp",
    price: 59.99,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057ab3fe?w=500&q=80",
    images: ["https://images.unsplash.com/photo-1507473885765-e6ed057ab3fe?w=800&q=80"],
    category: "Home & Living",
    vendor: "LightHaus",
    rating: 4.4,
    reviewCount: 178,
    description: "Sleek LED desk lamp with adjustable brightness and color temperature. Touch control with USB charging port.",
    features: ["LED technology", "5 brightness levels", "3 color temperatures", "USB charging port", "Touch control"],
    inStock: true,
  },
  {
    id: "6",
    name: "Running Shoes Ultra Boost",
    slug: "running-shoes-ultra-boost",
    price: 159.99,
    originalPrice: 199.99,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80",
    images: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80"],
    category: "Sports",
    vendor: "StrideTech",
    rating: 4.9,
    reviewCount: 2156,
    description: "Engineered for peak performance with responsive cushioning and breathable upper. Perfect for long-distance running.",
    features: ["Responsive cushioning", "Breathable mesh upper", "Rubber outsole", "Lightweight design", "Arch support"],
    inStock: true,
    badge: "Top Rated",
  },
  {
    id: "7",
    name: "Portable Bluetooth Speaker",
    slug: "portable-bluetooth-speaker",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&q=80",
    images: ["https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&q=80"],
    category: "Electronics",
    vendor: "SoundWave",
    rating: 4.3,
    reviewCount: 445,
    description: "Waterproof portable speaker with 360-degree sound. 24-hour battery life for outdoor adventures.",
    features: ["360° sound", "IPX7 waterproof", "24h battery", "Bluetooth 5.0", "Built-in microphone"],
    inStock: true,
  },
  {
    id: "8",
    name: "Ceramic Plant Pot Set",
    slug: "ceramic-plant-pot-set",
    price: 44.99,
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500&q=80",
    images: ["https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=800&q=80"],
    category: "Home & Living",
    vendor: "GreenSpace",
    rating: 4.6,
    reviewCount: 234,
    description: "Set of 3 handcrafted ceramic plant pots in modern minimalist design. Perfect for indoor plants.",
    features: ["Set of 3", "Handcrafted", "Drainage holes", "Matte finish", "Indoor/outdoor use"],
    inStock: true,
  },
];
