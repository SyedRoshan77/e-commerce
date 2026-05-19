import { Link } from "react-router-dom";
import { ArrowRight, Truck, Shield, RotateCcw, Headphones } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/ProductCard";
import { useProducts, useCategories } from "@/hooks/useFirebaseData";
import { Product, Category } from "@/data/products";

function HeroBanner() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-2xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-block bg-accent/10 text-accent font-semibold text-sm px-3 py-1 rounded-full mb-4">
              🛍️ New Season Arrivals
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4">
              Discover Products <br />
              <span className="text-gradient">You'll Love</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-lg">
              Shop from thousands of vendors with the best deals, fast shipping, and premium quality products.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/products">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground rounded-full px-8 font-semibold">
                  Shop Now <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link to="/products">
                <Button size="lg" variant="outline" className="rounded-full px-8 font-semibold">
                  Browse Categories
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
      {/* Decorative blobs */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute -bottom-20 right-1/4 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />
    </section>
  );
}

function CategoryGrid({ categories }: { categories: Category[] }) {
  return (
    <section className="container mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Shop by Category</h2>
        <Link to="/products" className="text-sm text-primary font-medium hover:underline flex items-center gap-1">
          View all <ArrowRight className="h-3 w-3" />
        </Link>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
        {categories.map((cat, i) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
          >
            <Link
              to={`/products?category=${encodeURIComponent(cat.name)}`}
              className="flex flex-col items-center gap-2 p-4 bg-card rounded-xl border border-border hover:border-primary/30 hover:shadow-card transition-all group"
            >
              <span className="text-3xl group-hover:scale-110 transition-transform">{cat.icon}</span>
              <span className="text-xs font-medium text-center">{cat.name}</span>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function FeaturedProducts({ products }: { products: Product[] }) {
  return (
    <section className="container mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Featured Products</h2>
        <Link to="/products" className="text-sm text-primary font-medium hover:underline flex items-center gap-1">
          View all <ArrowRight className="h-3 w-3" />
        </Link>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {products.slice(0, 8).map((product, i) => (
          <ProductCard key={product.id} product={product} index={i} />
        ))}
      </div>
    </section>
  );
}

function TrustBadges() {
  const badges = [
    { icon: Truck, label: "Free Shipping", desc: "On orders over $99" },
    { icon: Shield, label: "Secure Payments", desc: "100% protected" },
    { icon: RotateCcw, label: "Easy Returns", desc: "30-day returns" },
    { icon: Headphones, label: "24/7 Support", desc: "Dedicated help" },
  ];

  return (
    <section className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {badges.map(({ icon: Icon, label, desc }) => (
          <div key={label} className="flex items-center gap-3 p-4 bg-card rounded-xl border border-border">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <Icon className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="font-semibold text-sm">{label}</p>
              <p className="text-xs text-muted-foreground">{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function Index() {
  const { products, loading: productsLoading } = useProducts();
  const { categories, loading: categoriesLoading } = useCategories();

  if (productsLoading || categoriesLoading) {
    return <div className="container mx-auto px-4 py-8">Loading...</div>;
  }

  return (
    <div>
      <HeroBanner />
      <TrustBadges />
      <CategoryGrid categories={categories} />
      <FeaturedProducts products={products} />
    </div>
  );
}
