import { collection, getDocs, doc, getDoc, addDoc, updateDoc, deleteDoc, setDoc } from "firebase/firestore";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, updateProfile } from "firebase/auth";
import { db, auth } from "@/lib/firebase";
import { Product, Category } from "@/data/products";
import { UserRole } from "@/context/AuthContext";

export interface OrderItem {
  productId: string;
  name: string;
  vendor: string;
  vendorId: string;
  price: number;
  quantity: number;
  total: number;
}

export interface Order {
  id?: string;
  userId: string;
  userName: string;
  email: string;
  createdAt: string;
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  items: OrderItem[];
}

// Products collection
export const getProducts = async (): Promise<Product[]> => {
  try {
    const querySnapshot = await getDocs(collection(db, "products"));
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as Product));
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
};

export const getOrders = async (): Promise<Order[]> => {
  try {
    const querySnapshot = await getDocs(collection(db, "orders"));
    return querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    } as Order));
  } catch (error) {
    console.error("Error fetching orders:", error);
    return [];
  }
};

export const createOrder = async (order: Omit<Order, "id">): Promise<string | null> => {
  try {
    const docRef = await addDoc(collection(db, "orders"), order);
    return docRef.id;
  } catch (error) {
    console.error("Error creating order:", error);
    return null;
  }
};

export const getProductById = async (id: string): Promise<Product | null> => {
  try {
    const docRef = doc(db, "products", id);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return {
        id: docSnap.id,
        ...docSnap.data()
      } as Product;
    }
    return null;
  } catch (error) {
    console.error("Error fetching product:", error);
    return null;
  }
};

export const addProduct = async (product: Omit<Product, 'id'>): Promise<string | null> => {
  try {
    const docRef = await addDoc(collection(db, "products"), product);
    return docRef.id;
  } catch (error) {
    console.error("Error adding product:", error);
    return null;
  }
};

// Categories collection
export const getCategories = async (): Promise<Category[]> => {
  try {
    const querySnapshot = await getDocs(collection(db, "categories"));
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as Category));
  } catch (error) {
    console.error("Error fetching categories:", error);
    return [];
  }
};

// Authentication functions
export const signupWithEmail = async (
  email: string,
  password: string,
  name: string,
  role: UserRole = "user",
  businessName?: string
) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(userCredential.user, { displayName: name });

    const actualRole: UserRole = role === "vendor" ? "vendor_pending" : role;
    const status = role === "vendor" ? "pending" : "active";

    // Store user data in Firestore
    const userData: Record<string, unknown> = {
      uid: userCredential.user.uid,
      email,
      name,
      role: actualRole,
      status,
      createdAt: new Date().toISOString(),
    };

    if (role === "vendor") {
      userData.businessName = businessName || "";
    }

    await setDoc(doc(db, "users", userCredential.user.uid), userData);

    return userCredential.user;
  } catch (error) {
    const message = error instanceof Error ? error.message : "Signup failed";
    throw new Error(message);
  }
};

export const loginWithEmail = async (email: string, password: string) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return userCredential.user;
  } catch (error) {
    const message = error instanceof Error ? error.message : "Login failed";
    throw new Error(message);
  }
};

export const logout = async () => {
  try {
    await signOut(auth);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Logout failed";
    throw new Error(message);
  }
};

// User management functions
export const getUsers = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, "users"));
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error("Error fetching users:", error);
    return [];
  }
};

export const updateUserRole = async (
  uid: string,
  role: UserRole,
  status: "active" | "pending" | "rejected" = "active",
  businessName?: string
) => {
  try {
    const updateData: Record<string, unknown> = { role, status };
    if (businessName !== undefined) updateData.businessName = businessName;
    await updateDoc(doc(db, "users", uid), updateData);
  } catch (error) {
    console.error("Error updating user role:", error);
    throw error;
  }
};

export const deleteUserRecord = async (uid: string) => {
  try {
    await deleteDoc(doc(db, "users", uid));
  } catch (error) {
    console.error("Error deleting user record:", error);
    throw error;
  }
};

export const getCurrentUser = () => {
  return auth.currentUser;
};