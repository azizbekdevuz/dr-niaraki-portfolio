/**
 * Script to create the first admin user
 * 
 * Usage:
 *   npx tsx scripts/create-admin.ts <email> <password> [name]
 * 
 * Example:
 *   npx tsx scripts/create-admin.ts admin@example.com mypassword123 "Admin User"
 */

import { MongoClient } from "mongodb";
import bcrypt from "bcryptjs";
import { config } from "dotenv";
import { resolve } from "path";

// Load environment variables from .env.local
try {
  config({ path: resolve(process.cwd(), ".env.local") });
} catch (error) {
  // Fallback to .env if .env.local doesn't exist
  config();
}

const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  console.error("❌ Error: MONGO_URI environment variable is not set");
  console.error("Please set MONGO_URI in your .env.local file");
  process.exit(1);
}

const [email, password, name] = process.argv.slice(2);

if (!email || !password) {
  console.error("❌ Error: Email and password are required");
  console.error("\nUsage: npx tsx scripts/create-admin.ts <email> <password> [name]");
  console.error("\nExample: npx tsx scripts/create-admin.ts admin@example.com mypassword123 \"Admin User\"");
  process.exit(1);
}

async function createAdmin() {
  const client = new MongoClient(MONGO_URI);

  try {
    await client.connect();
    console.log("✅ Connected to MongoDB");

    const db = client.db("dr-niaraki-portfolio");
    const usersCollection = db.collection("users");

    // Check if user already exists
    const existingUser = await usersCollection.findOne({ email });
    if (existingUser) {
      console.error(`❌ Error: User with email ${email} already exists`);
      process.exit(1);
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 10);

    // Create user
    const result = await usersCollection.insertOne({
      email,
      passwordHash,
      name: name || "Admin User",
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    console.log("\n✅ Admin user created successfully!");
    console.log(`   Email: ${email}`);
    console.log(`   Name: ${name || "Admin User"}`);
    console.log(`   User ID: ${result.insertedId}`);
    console.log("\n📝 You can now log in at /admin/login");
  } catch (error) {
    console.error("❌ Error creating admin user:", error);
    process.exit(1);
  } finally {
    await client.close();
  }
}

createAdmin();

