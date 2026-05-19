import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">M</span>
              </div>
              <span className="font-bold text-lg">MarketPlace</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Your one-stop multi-vendor marketplace for quality products.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-3 text-sm">Shop</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <Link to="/products" className="block hover:text-primary transition-colors">All Products</Link>
              <Link to="/products?category=Electronics" className="block hover:text-primary transition-colors">Electronics</Link>
              <Link to="/products?category=Fashion" className="block hover:text-primary transition-colors">Fashion</Link>
              <Link to="/products" className="block hover:text-primary transition-colors">Deals</Link>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-3 text-sm">Support</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <span className="block">Help Center</span>
              <span className="block">Shipping Info</span>
              <span className="block">Returns</span>
              <span className="block">Contact Us</span>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-3 text-sm">Sell on MarketPlace</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <Link to="/vendor-signup" className="block hover:text-primary transition-colors font-medium text-primary">
                Become a Seller
              </Link>
              <Link to="/vendor-login" className="block hover:text-primary transition-colors">Seller Login</Link>
              <span className="block">Seller Policies</span>
            </div>
          </div>
        </div>
        <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
          © 2026 MarketPlace. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
