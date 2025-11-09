import { getDatabase } from "@/lib/mongodb";
import { ObjectId } from "mongodb";
import { ParseWarning } from "@/types/resume";

export interface UploadLog {
  _id?: ObjectId;
  userId: ObjectId;
  fileName: string;
  fileSize: number;
  parseWarnings: ParseWarning[];
  success: boolean;
  errorMessage?: string;
  createdAt: Date;
}

export interface UploadLogInput {
  userId: string;
  fileName: string;
  fileSize: number;
  parseWarnings: ParseWarning[];
  success: boolean;
  errorMessage?: string;
}

/**
 * Upload log model operations
 * Tracks all resume uploads for audit and debugging
 */
export class UploadLogModel {
  private static collectionName = "uploadLogs";

  /**
   * Create a new upload log entry
   */
  static async create(logInput: UploadLogInput): Promise<UploadLog> {
    const db = await getDatabase();
    const collection = db.collection<UploadLog>(this.collectionName);

    const log: UploadLog = {
      userId: new ObjectId(logInput.userId),
      fileName: logInput.fileName,
      fileSize: logInput.fileSize,
      parseWarnings: logInput.parseWarnings,
      success: logInput.success,
      errorMessage: logInput.errorMessage,
      createdAt: new Date(),
    };

    const result = await collection.insertOne(log);
    return { ...log, _id: result.insertedId };
  }

  /**
   * Get recent upload logs for a user
   */
  static async getRecent(userId: string, limit = 10): Promise<UploadLog[]> {
    const db = await getDatabase();
    const collection = db.collection<UploadLog>(this.collectionName);

    return collection
      .find({ userId: new ObjectId(userId) })
      .sort({ createdAt: -1 })
      .limit(limit)
      .toArray();
  }

  /**
   * Get upload log by ID
   */
  static async findById(logId: string): Promise<UploadLog | null> {
    const db = await getDatabase();
    const collection = db.collection<UploadLog>(this.collectionName);
    return collection.findOne({ _id: new ObjectId(logId) });
  }
}

