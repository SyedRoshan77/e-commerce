import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CartProvider } from "@/context/CartContext";
import { AuthProvider } from "@/context/AuthContext";
import PublicLayout from "@/components/layout/PublicLayout";
import ProtectedLayout from "@/components/layout/ProtectedLayout";
import { RoleGuard } from "@/components/layout/RoleGuard";
import Index from "./pages/Index";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import VendorLogin from "./pages/VendorLogin";
import VendorSignup from "./pages/VendorSignup";
import AdminPanel from "./pages/AdminPanel";
import VendorPanel from "./pages/VendorPanel";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <CartProvider>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/vendor-login" element={<VendorLogin />} />
              <Route path="/vendor-signup" element={<VendorSignup />} />
              <Route element={<PublicLayout />}>
                <Route path="/" element={<Index />} />
                <Route path="/products" element={<Products />} />
                <Route path="/product/:slug" element={<ProductDetail />} />
              </Route>
              <Route element={<ProtectedLayout />}>
                <Route
                  path="/cart"
                  element={
                    <RoleGuard allowedRoles={["user"]} redirectPath="/">
                      <Cart />
                    </RoleGuard>
                  }
                />
                <Route
                  path="/admin"
                  element={
                    <RoleGuard allowedRoles={["admin"]} redirectPath="/">
                      <AdminPanel />
                    </RoleGuard>
                  }
                />
                <Route
                  path="/vendor"
                  element={
                    <RoleGuard allowedRoles={["vendor", "vendor_pending", "admin"]} redirectPath="/">
                      <VendorPanel />
                    </RoleGuard>
                  }
                />
              </Route>
              <Route path="*" element={<NotFound />} />
            </Routes>
          </CartProvider>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
