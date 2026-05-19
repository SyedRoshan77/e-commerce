import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { signupWithEmail } from "@/lib/firebaseService";
import { toast } from "sonner";
import { useAuth } from "@/context/AuthContext";

export default function VendorSignup() {
  const navigate = useNavigate();
  const { userData } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [name, setName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (userData) {
      if (userData.role === "vendor" || userData.role === "vendor_pending") {
        navigate("/vendor");
      } else if (userData.role === "admin") {
        navigate("/admin");
      }
    }
  }, [userData, navigate]);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    setLoading(true);
    try {
      await signupWithEmail(email, password, name, "vendor_pending", businessName);
      toast.success("Signup successful! Your account is pending approval.");
      navigate("/vendor-login");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Signup failed";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5 flex items-center justify-center px-4">
      <Card className="w-full max-w-md p-8">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold mb-2">Become a Seller</h1>
          <p className="text-muted-foreground">Create your seller account</p>
        </div>

        <form onSubmit={handleSignup} className="space-y-4">
          <div>
            <label htmlFor="name" className="text-sm font-medium">
              Full Name
            </label>
            <Input
              id="name"
              type="text"
              placeholder="John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="mt-1"
            />
          </div>

          <div>
            <label htmlFor="businessName" className="text-sm font-medium">
              Business / Company Name
            </label>
            <Input
              id="businessName"
              type="text"
              placeholder="Acme Store"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              required
              className="mt-1"
            />
          </div>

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

          <div>
            <label htmlFor="confirmPassword" className="text-sm font-medium">
              Confirm Password
            </label>
            <Input
              id="confirmPassword"
              type="password"
              placeholder="••••••••"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              className="mt-1"
            />
          </div>

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Signing up..." : "Sign Up as Seller"}
          </Button>
        </form>

        <div className="mt-4 rounded-lg border border-border bg-secondary p-4 text-sm text-muted-foreground">
          Your seller registration is pending admin approval. Once approved, your account will be upgraded to a seller dashboard.
        </div>

        <div className="mt-6 text-center text-sm">
          <p className="text-muted-foreground">
            Already have a seller account?{" "}
            <Link to="/vendor-login" className="text-primary hover:underline font-medium">
              Login as seller
            </Link>
          </p>
          <p className="text-muted-foreground mt-2">
            <Link to="/signup" className="text-primary hover:underline font-medium">
              Customer Signup
            </Link>
          </p>
        </div>
      </Card>
    </div>
  );
}