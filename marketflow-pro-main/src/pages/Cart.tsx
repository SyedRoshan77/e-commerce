import { Link, useNavigate } from "react-router-dom";
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { createOrder } from "@/lib/firebaseService";
import { toast } from "sonner";
import { useState, useEffect } from "react";

export default function Cart() {
  const { items, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();
  const { userData } = useAuth();
  const navigate = useNavigate();
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    if (userData && userData.role !== "user") {
      navigate(userData.role === "admin" ? "/admin" : "/vendor", { replace: true });
    }
  }, [navigate, userData]);

  const shipping = totalPrice >= 99 ? 0 : 9.99;
  const tax = totalPrice * 0.08;
  const total = totalPrice + shipping + tax;

  const handleCheckout = async () => {
    if (!userData || userData.role !== "user") {
      toast.error("Only customers can checkout.");
      return;
    }

    if (items.length === 0) {
      toast.error("Your cart is empty.");
      return;
    }

    setProcessing(true);

    try {
      const orderItems = items.map((item) => ({
        productId: item.product.id,
        name: item.product.name,
        vendor: item.product.vendor,
        vendorId: item.product.vendorId,
        price: item.product.price,
        quantity: item.quantity,
        total: item.product.price * item.quantity,
      }));

      const orderId = await createOrder({
        userId: userData.uid,
        userName: userData.name,
        email: userData.email,
        createdAt: new Date().toISOString(),
        subtotal: totalPrice,
        shipping,
        tax,
        total,
        items: orderItems,
      });

      if (!orderId) {
        throw new Error("Order creation failed");
      }

      clearCart();
      toast.success("Order placed successfully.");
      navigate("/products");
    } catch (error) {
      console.error(error);
      toast.error("Checkout failed. Please try again.");
    } finally {
      setProcessing(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <ShoppingBag className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
        <h2 className="text-2xl font-bold mb-2">Your cart is empty</h2>
        <p className="text-muted-foreground mb-6">Looks like you haven't added anything yet.</p>
        <Link to="/products">
          <Button className="bg-accent hover:bg-accent/90 text-accent-foreground rounded-full px-8">
            Start Shopping <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-8">Shopping Cart ({items.length} items)</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          <AnimatePresence>
            {items.map((item) => (
              <motion.div
                key={item.product.id}
                layout
                exit={{ opacity: 0, x: -100 }}
                className="flex gap-4 bg-card rounded-xl border border-border p-4"
              >
                <Link to={`/product/${item.product.slug}`} className="shrink-0">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-24 h-24 object-cover rounded-lg"
                  />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link to={`/product/${item.product.slug}`}>
                    <h3 className="font-semibold text-sm hover:text-primary transition-colors line-clamp-1">
                      {item.product.name}
                    </h3>
                  </Link>
                  <p className="text-xs text-muted-foreground mt-0.5">{item.product.vendor}</p>
                  <p className="font-bold mt-2">${item.product.price.toFixed(2)}</p>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center border border-border rounded-lg">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="p-1.5 hover:bg-secondary transition-colors"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="px-3 text-sm font-medium">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="p-1.5 hover:bg-secondary transition-colors"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="text-muted-foreground hover:text-destructive transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          <Button variant="ghost" size="sm" className="text-muted-foreground" onClick={clearCart}>
            Clear cart
          </Button>
        </div>

        {/* Order Summary */}
        <div className="bg-card rounded-xl border border-border p-6 h-fit sticky top-32 space-y-4">
          <h3 className="font-bold text-lg">Order Summary</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-medium">${totalPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Shipping</span>
              <span className={`font-medium ${shipping === 0 ? "text-success" : ""}`}>
                {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Tax</span>
              <span className="font-medium">${tax.toFixed(2)}</span>
            </div>
          </div>
          <div className="border-t border-border pt-4 flex justify-between">
            <span className="font-bold">Total</span>
            <span className="font-bold text-xl">${total.toFixed(2)}</span>
          </div>

          {/* Coupon */}
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Coupon code"
              className="flex-1 px-3 py-2 bg-secondary rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
            <Button variant="outline" size="sm">Apply</Button>
          </div>

          <Button
            className="w-full bg-accent hover:bg-accent/90 text-accent-foreground rounded-full font-semibold"
            size="lg"
            onClick={handleCheckout}
            disabled={processing}
          >
            {processing ? "Processing..." : "Proceed to Checkout"}
          </Button>
          <Link to="/products" className="block text-center text-sm text-primary hover:underline">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
