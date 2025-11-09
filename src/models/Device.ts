import { getDatabase } from "@/lib/mongodb";
import { ObjectId } from "mongodb";
import crypto from "crypto";

export interface Device {
  _id?: ObjectId;
  userId: ObjectId;
  deviceFingerprint: string; // Hashed device fingerprint
  lastKnownIp: string;
  userAgent?: string;
  trusted: boolean;
  createdAt: Date;
  lastUsedAt: Date;
}

export interface DeviceInput {
  userId: string;
  deviceFingerprint: string; // Raw fingerprint from client
  ip: string;
  userAgent?: string;
}

/**
 * Device model operations
 * Handles device trust and fingerprinting
 */
export class DeviceModel {
  private static collectionName = "devices";

  /**
   * Hash device fingerprint for storage
   */
  private static hashFingerprint(fingerprint: string): string {
    return crypto.createHash("sha256").update(fingerprint).digest("hex");
  }

  /**
   * Register a new device (trust it)
   */
  static async register(deviceInput: DeviceInput): Promise<Device> {
    const db = await getDatabase();
    const collection = db.collection<Device>(this.collectionName);

    const hashedFingerprint = this.hashFingerprint(deviceInput.deviceFingerprint);

    const device: Device = {
      userId: new ObjectId(deviceInput.userId),
      deviceFingerprint: hashedFingerprint,
      lastKnownIp: deviceInput.ip,
      userAgent: deviceInput.userAgent,
      trusted: true,
      createdAt: new Date(),
      lastUsedAt: new Date(),
    };

    const result = await collection.insertOne(device);
    return { ...device, _id: result.insertedId };
  }

  /**
   * Check if device is trusted
   */
  static async isTrusted(
    userId: string,
    deviceFingerprint: string
  ): Promise<boolean> {
    const db = await getDatabase();
    const collection = db.collection<Device>(this.collectionName);

    const hashedFingerprint = this.hashFingerprint(deviceFingerprint);

    const device = await collection.findOne({
      userId: new ObjectId(userId),
      deviceFingerprint: hashedFingerprint,
      trusted: true,
    });

    if (device) {
      // Update last used timestamp
      await collection.updateOne(
        { _id: device._id },
        { $set: { lastUsedAt: new Date() } }
      );
      return true;
    }

    return false;
  }

  /**
   * Get all trusted devices for a user
   */
  static async getTrustedDevices(userId: string): Promise<Device[]> {
    const db = await getDatabase();
    const collection = db.collection<Device>(this.collectionName);

    return collection
      .find({
        userId: new ObjectId(userId),
        trusted: true,
      })
      .sort({ lastUsedAt: -1 })
      .toArray();
  }

  /**
   * Revoke device trust
   */
  static async revoke(deviceId: string, userId: string): Promise<void> {
    const db = await getDatabase();
    const collection = db.collection<Device>(this.collectionName);

    await collection.updateOne(
      {
        _id: new ObjectId(deviceId),
        userId: new ObjectId(userId),
      },
      { $set: { trusted: false } }
    );
  }

  /**
   * Update device IP and last used timestamp
   */
  static async updateLastUsed(
    userId: string,
    deviceFingerprint: string,
    ip: string
  ): Promise<void> {
    const db = await getDatabase();
    const collection = db.collection<Device>(this.collectionName);

    const hashedFingerprint = this.hashFingerprint(deviceFingerprint);

    await collection.updateOne(
      {
        userId: new ObjectId(userId),
        deviceFingerprint: hashedFingerprint,
      },
      {
        $set: {
          lastKnownIp: ip,
          lastUsedAt: new Date(),
        },
      }
    );
  }
}

