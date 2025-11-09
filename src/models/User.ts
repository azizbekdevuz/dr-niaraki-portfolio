import { getDatabase } from "@/lib/mongodb";
import bcrypt from "bcryptjs";
import { ObjectId } from "mongodb";

export interface User {
  _id?: ObjectId;
  email: string;
  passwordHash: string;
  name?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserInput {
  email: string;
  password: string;
  name?: string;
}

/**
 * User model operations
 */
export class UserModel {
  private static collectionName = "users";

  /**
   * Create a new user with hashed password
   */
  static async create(userInput: UserInput): Promise<User> {
    const db = await getDatabase();
    const collection = db.collection<User>(this.collectionName);

    // Check if user already exists
    const existing = await collection.findOne({ email: userInput.email });
    if (existing) {
      throw new Error("User with this email already exists");
    }

    // Hash password
    const passwordHash = await bcrypt.hash(userInput.password, 10);

    const user: User = {
      email: userInput.email,
      passwordHash,
      name: userInput.name,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const result = await collection.insertOne(user);
    return { ...user, _id: result.insertedId };
  }

  /**
   * Find user by email
   */
  static async findByEmail(email: string): Promise<User | null> {
    const db = await getDatabase();
    const collection = db.collection<User>(this.collectionName);
    return collection.findOne({ email });
  }

  /**
   * Verify password
   */
  static async verifyPassword(
    user: User,
    password: string
  ): Promise<boolean> {
    return bcrypt.compare(password, user.passwordHash);
  }

  /**
   * Update user
   */
  static async update(
    userId: string,
    updates: Partial<Omit<User, "_id" | "passwordHash">>
  ): Promise<void> {
    const db = await getDatabase();
    const collection = db.collection<User>(this.collectionName);
    await collection.updateOne(
      { _id: new ObjectId(userId) },
      { $set: { ...updates, updatedAt: new Date() } }
    );
  }
}

