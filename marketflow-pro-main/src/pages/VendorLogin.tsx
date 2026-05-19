import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { loginWithEmail } from "@/lib/firebaseService";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";

export default function VendorLogin() {
  const navigate = useNavigate();
  const { userData } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // Redirect if already logged in as vendor
  React.useEffect(() => {
    if (userData) {
      if (userData.role === "vendor" || userData.role === "vendor_pending") {
        navigate("/vendor");
      } else if (userData.role === "admin") {
        navigate("/admin");
      }
    }
  }, [userData, navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await loginWithEmail(email, password);
      toast.success("Login successful!");
      // Navigation will be handled by the useEffect above
    } catch (error) {
      const message = error instanceof Error ? error.message : "Login failed";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5 flex items-center justify-center px-4">
      <Card className="w-full max-w-md p-8">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold mb-2">Seller Login</h1>
          <p className="text-muted-foreground">Sign in to your seller account</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label htmlFor="email" className="text-sm font-medium">
              Email
            </label>
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="mt-1"
            />
          </div>

          <div>
            <label htmlFor="password" className="text-sm font-medium">
              Password
            </label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="mt-1"
            />
          </div>

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </Button>
        </form>

        <div className="mt-6 text-center text-sm">
          <p className="text-muted-foreground">
            Don't have a seller account?{" "}
            <Link to="/vendor-signup" className="text-primary hover:underline font-medium">
              Sign up as seller
            </Link>
          </p>
          <p className="text-muted-foreground mt-2">
            <Link to="/login" className="text-primary hover:underline font-medium">
              Customer Login
            </Link>
          </p>
        </div>
      </Card>
    </div>
  );
}