import React, { createContext, useContext, useState, useEffect } from "react";
import { User, onAuthStateChanged } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { loginWithEmail, signupWithEmail, logout as firebaseLogout } from "@/lib/firebaseService";

export type UserRole = "user" | "vendor" | "admin" | "vendor_pending";
export type UserStatus = "active" | "pending" | "rejected";

export interface UserData {
  uid: string;
  email: string;
  name: string;
  role: UserRole;
  status: UserStatus;
  createdAt: string;
  businessName?: string;
}

interface AuthContextType {
  user: User | null;
  userData: UserData | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, name: string, role?: UserRole, businessName?: string) => Promise<void>;
  logout: () => Promise<void>;
  updateUserRole: (uid: string, role: UserRole, status?: UserStatus) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        setUser(firebaseUser);
        // Fetch user data from Firestore
        try {
          const userDoc = await getDoc(doc(db, "users", firebaseUser.uid));
          if (userDoc.exists()) {
            setUserData(userDoc.data() as UserData);
          }
        } catch (error) {
          console.error("Error fetching user data:", error);
        }
      } else {
        setUser(null);
        setUserData(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async (email: string, password: string) => {
    await loginWithEmail(email, password);
  };

  const signup = async (
    email: string,
    password: string,
    name: string,
    role: UserRole = "user",
    businessName?: string
  ) => {
    await signupWithEmail(email, password, name, role, businessName);
  };

  const logout = async () => {
    await firebaseLogout();
    setUser(null);
    setUserData(null);
  };

  const updateUserRole = async (uid: string, role: UserRole) => {
    try {
      await setDoc(doc(db, "users", uid), { role }, { merge: true });
      if (userData && userData.uid === uid) {
        setUserData({ ...userData, role });
      }
    } catch (error) {
      console.error("Error updating user role:", error);
      throw error;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        userData,
        loading,
        login,
        signup,
        logout,
        updateUserRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}