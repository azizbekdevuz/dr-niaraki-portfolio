/**
 * Script to create the first admin user (JavaScript version)
 * 
 * Usage:
 *   node scripts/create-admin.js <email> <password> [name]
 * 
 * Example:
 *   node scripts/create-admin.js admin@example.com mypassword123 "Admin User"
 */

require("dotenv").config({ path: ".env.local" });
const { MongoClient } = require("mongodb");
const bcrypt = require("bcryptjs");

const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  console.error("❌ Error: MONGO_URI environment variable is not set");
  console.error("Please set MONGO_URI in your .env.local file");
  process.exit(1);
}

const [email, password, name] = process.argv.slice(2);

if (!email || !password) {
  console.error("❌ Error: Email and password are required");
  console.error("\nUsage: node scripts/create-admin.js <email> <password> [name]");
  console.error("\nExample: node scripts/create-admin.js admin@example.com mypassword123 \"Admin User\"");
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

