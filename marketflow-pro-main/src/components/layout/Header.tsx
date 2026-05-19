import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, ShoppingCart, Heart, User, Menu, X, LogOut, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { logout } from "@/lib/firebaseService";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";

export function Header() {
  const { totalItems } = useCart();
  const { user, userData, logout: authLogout } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      authLogout();
      toast.success("Logged out successfully");
      navigate("/");
    } catch (error) {
      toast.error("Failed to logout");
    }
  };

  const role = userData?.role;
  const isVendor = role === "vendor" || role === "vendor_pending";
  const isAdmin = role === "admin";
  const showUserNav = !isVendor && !isAdmin;

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur-xl">
      {/* Top banner */}
      <div className="bg-primary text-primary-foreground text-center text-xs py-1.5 font-medium tracking-wide">
        🎉 Free shipping on orders over $99 — Use code <span className="font-bold">WELCOME10</span> for 10% off
      </div>

      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">M</span>
            </div>
            <span className="font-bold text-xl text-foreground hidden sm:block">
              Market<span className="text-primary">Place</span>
            </span>
          </Link>

          {/* Search */}
          {!isAdmin && (
            <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-xl">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search products, brands, categories..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-secondary rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
                />
              </div>
            </form>
          )}

          {/* Actions */}
          <div className="flex items-center gap-1">
            {showUserNav && (
              <>
                <Button variant="ghost" size="icon" className="hidden sm:flex text-muted-foreground hover:text-foreground">
                  <Heart className="h-5 w-5" />
                </Button>
                <Link to="/cart">
                  <Button variant="ghost" size="icon" className="relative text-muted-foreground hover:text-foreground">
                    <ShoppingCart className="h-5 w-5" />
                    {totalItems > 0 && (
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute -top-0.5 -right-0.5 bg-accent text-accent-foreground text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center"
                      >
                        {totalItems}
                      </motion.span>
                    )}
                  </Button>
                </Link>
              </>
            )}
            {isVendor && (
              <Link to="/vendor">
                <Button variant="secondary" size="sm" className="hidden md:inline-flex">
                  Vendor Dashboard
                </Button>
              </Link>
            )}
            {isAdmin && (
              <div className="hidden md:flex items-center gap-2">
                <Link to="/admin">
                  <Button variant="secondary" size="sm">
                    Admin Panel
                  </Button>
                </Link>
                <Link to="/vendor">
                  <Button variant="outline" size="sm">
                    Vendor Panel
                  </Button>
                </Link>
              </div>
            )}
            {user ? (
              <div className="relative group">
                <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                  <User className="h-5 w-5" />
                </Button>
                <div className="absolute right-0 top-full mt-2 w-48 bg-card border border-border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div className="p-3 border-b border-border">
                    <p className="font-medium text-sm">{userData?.name}</p>
                    <p className="text-xs text-muted-foreground">{userData?.role}</p>
                  </div>
                  <div className="p-1">
                    {userData?.role === "admin" && (
                      <Link to="/admin">
                        <Button variant="ghost" size="sm" className="w-full justify-start">
                          <Settings className="h-4 w-4 mr-2" />
                          Admin Panel
                        </Button>
                      </Link>
                    )}
                    {(userData?.role === "vendor" || userData?.role === "admin") && (
                      <Link to="/vendor">
                        <Button variant="ghost" size="sm" className="w-full justify-start">
                          <Settings className="h-4 w-4 mr-2" />
                          Vendor Panel
                        </Button>
                      </Link>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      className="w-full justify-start text-destructive hover:text-destructive"
                      onClick={handleLogout}
                    >
                      <LogOut className="h-4 w-4 mr-2" />
                      Logout
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              <Link to="/login">
                <Button variant="ghost" size="icon" className="hidden sm:flex text-muted-foreground hover:text-foreground">
                  <User className="h-5 w-5" />
                </Button>
              </Link>
            )}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden text-muted-foreground"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Categories nav */}
        <nav className="hidden md:flex items-center gap-6 pb-2 text-sm">
          {showUserNav ? (
            <>
              {["All Categories", "Electronics", "Fashion", "Home & Living", "Sports", "Beauty", "Deals"].map((cat) => (
                <Link
                  key={cat}
                  to={cat === "All Categories" ? "/products" : `/products?category=${encodeURIComponent(cat)}`}
                  className="text-muted-foreground hover:text-primary transition-colors whitespace-nowrap font-medium"
                >
                  {cat === "Deals" ? <span className="text-accent font-semibold">{cat} 🔥</span> : cat}
                </Link>
              ))}
              {(!user || userData?.role === "user" || userData?.status === "rejected") && (
                <Link
                  to="/signup?role=vendor"
                  className="text-muted-foreground hover:text-primary transition-colors whitespace-nowrap font-medium"
                >
                  Become a Vendor
                </Link>
              )}
            </>
          ) : (
            <>
              {isVendor && (
                <Link
                  to="/vendor"
                  className="text-muted-foreground hover:text-primary transition-colors whitespace-nowrap font-medium"
                >
                  Vendor Dashboard
                </Link>
              )}
              {isAdmin && (
                <Link
                  to="/admin"
                  className="text-muted-foreground hover:text-primary transition-colors whitespace-nowrap font-medium"
                >
                  Admin Panel
                </Link>
              )}
            </>
          )}
        </nav>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden border-t border-border bg-card overflow-hidden"
          >
            <div className="p-4 space-y-3">
              {!isAdmin && (
                <form onSubmit={handleSearch}>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="Search products..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 bg-secondary rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                    />
                  </div>
                </form>
              )}
              {showUserNav ? (
                ["All Categories", "Electronics", "Fashion", "Home & Living", "Sports", "Beauty"].map((cat) => (
                  <Link
                    key={cat}
                    to={cat === "All Categories" ? "/products" : `/products?category=${encodeURIComponent(cat)}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2 text-muted-foreground hover:text-primary font-medium"
                  >
                    {cat}
                  </Link>
                ))
              ) : (
                <>
                  {isVendor && (
                    <Link
                      to="/vendor"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block py-2 text-muted-foreground hover:text-primary font-medium"
                    >
                      Vendor Dashboard
                    </Link>
                  )}
                  {isAdmin && (
                    <Link
                      to="/admin"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block py-2 text-muted-foreground hover:text-primary font-medium"
                    >
                      Admin Panel
                    </Link>
                  )}
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
