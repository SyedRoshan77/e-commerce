import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/context/AuthContext";
import { getUsers, deleteUserRecord, updateUserRole } from "@/lib/firebaseService";
import { getProducts } from "@/lib/firebaseService";
import { toast } from "sonner";

interface User {
  id: string;
  uid: string;
  email: string;
  name: string;
  role: "user" | "vendor" | "admin" | "vendor_pending";
  status: "active" | "pending" | "rejected";
  createdAt: string;
  businessName?: string;
}

interface VendorStats {
  uid: string;
  name: string;
  businessName?: string;
  email: string;
  status: string;
  productCount: number;
  totalSales: number;
  isActive: boolean;
}

export default function AdminPanel() {
  const { userData } = useAuth();
  const [users, setUsers] = useState<User[]>([]);
  const [vendorStats, setVendorStats] = useState<VendorStats[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (userData?.role !== "admin") {
      return;
    }
    fetchData();
  }, [userData]);

  const fetchData = async () => {
    try {
      const [allUsers, allProducts] = await Promise.all([
        getUsers(),
        getProducts()
      ]);

      setUsers(allUsers);

      // Calculate vendor statistics
      const vendors = allUsers.filter(user => user.role === "vendor" || user.role === "vendor_pending");
      const stats = vendors.map(vendor => {
        const vendorProducts = allProducts.filter(product => product.vendorId === vendor.uid);
        const totalSales = vendorProducts.reduce((sum, product) => sum + (product.price * (product.salesCount || 0)), 0);

        return {
          uid: vendor.uid,
          name: vendor.name,
          businessName: vendor.businessName,
          email: vendor.email,
          status: vendor.status,
          productCount: vendorProducts.length,
          totalSales,
          isActive: vendor.status === "active"
        };
      });

      setVendorStats(stats);
    } catch (error) {
      toast.error("Failed to fetch data");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteUser = async (userId: string) => {
    if (!confirm("Delete this user record permanently?")) return;

    try {
      await deleteUserRecord(userId);
      setUsers(users.filter((user) => user.uid !== userId));
      toast.success("User successfully deleted");
    } catch (error) {
      toast.error("Failed to delete user");
    }
  };

  const handleApproveVendor = async (uid: string) => {
    if (!confirm("Approve this vendor and activate their account?")) return;

    try {
      await updateUserRole(uid, "vendor", "active");
      toast.success("Vendor approved and activated");
      // Refresh data
      await fetchData();
    } catch (error) {
      toast.error("Failed to approve vendor");
    }
  };

  if (userData?.role !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="w-full max-w-md p-8 text-center">
          <h1 className="text-2xl font-bold mb-4">Access Denied</h1>
          <p className="text-muted-foreground">You don't have permission to access this page.</p>
        </Card>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div>Loading...</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Admin Panel</h1>
        <p className="text-muted-foreground">Manage vendors and view sales statistics</p>
      </div>

      {/* Vendor Statistics */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Vendor Statistics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{vendorStats.length}</div>
              <div className="text-sm text-muted-foreground">Total Vendors</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {vendorStats.filter(v => v.isActive).length}
              </div>
              <div className="text-sm text-muted-foreground">Active Vendors</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {vendorStats.reduce((sum, v) => sum + v.productCount, 0)}
              </div>
              <div className="text-sm text-muted-foreground">Total Products</div>
            </div>
          </div>

          <div className="space-y-4">
            {vendorStats.map((vendor) => (
              <div key={vendor.uid} className="flex flex-col gap-4 p-4 border rounded-lg md:flex-row md:items-center md:justify-between">
                <div className="flex-1">
                  <div className="font-medium">{vendor.businessName || vendor.name}</div>
                  <div className="text-sm text-muted-foreground">{vendor.email}</div>
                  <div className="text-xs text-muted-foreground mt-1">
                    Status: <Badge variant={vendor.isActive ? "default" : "secondary"}>
                      {vendor.status}
                    </Badge>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-4 text-sm">
                  <div>
                    <div className="font-medium">{vendor.productCount}</div>
                    <div className="text-muted-foreground">Products</div>
                  </div>
                  <div>
                    <div className="font-medium">${vendor.totalSales.toFixed(2)}</div>
                    <div className="text-muted-foreground">Total Sales</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Pending Vendor Requests */}
      <Card>
        <CardHeader>
          <CardTitle>Pending Vendor Requests</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {users.filter(user => user.role === "vendor_pending").map((user) => (
              <div key={user.id} className="flex flex-col gap-4 p-4 border rounded-lg md:flex-row md:items-center md:justify-between">
                <div className="flex-1">
                  <div className="font-medium">{user.businessName || user.name}</div>
                  <div className="text-sm text-muted-foreground">{user.email}</div>
                  <div className="text-xs text-muted-foreground">
                    Applied: {new Date(user.createdAt).toLocaleDateString()}
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="secondary">Pending Approval</Badge>
                  <Button variant="default" size="sm" onClick={() => handleApproveVendor(user.uid)}>
                    Approve
                  </Button>
                  <Button variant="destructive" size="sm" onClick={() => handleDeleteUser(user.uid)}>
                    Delete
                  </Button>
                </div>
              </div>
            ))}
            {users.filter(user => user.role === "vendor_pending").length === 0 && (
              <div className="text-center text-muted-foreground py-8">
                No pending vendor requests
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}