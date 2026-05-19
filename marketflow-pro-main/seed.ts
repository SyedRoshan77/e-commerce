import { collection, addDoc } from "firebase/firestore";
import { db } from "./src/lib/firebase";
import { products, categories } from "./src/data/products";

async function seedData() {
  try {
    console.log("Seeding categories...");
    for (const category of categories) {
      await addDoc(collection(db, "categories"), {
        name: category.name,
        slug: category.slug,
        icon: category.icon,
        productCount: category.productCount
      });
    }
    console.log("Categories seeded successfully");

    console.log("Seeding products...");
    for (const product of products) {
      const { id, ...productData } = product;
      await addDoc(collection(db, "products"), productData);
    }
    console.log("Products seeded successfully");

    console.log("Data seeding completed!");
  } catch (error) {
    console.error("Error seeding data:", error);
  }
}

seedData();