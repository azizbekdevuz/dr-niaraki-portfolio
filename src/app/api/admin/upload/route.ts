import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { DeviceModel } from "@/models/Device";
import { UploadLogModel } from "@/models/UploadLog";
import { parseDocxToResume } from "@/lib/parser/docx-parser";
import { commitFileToGitHub, getGitHubConfig } from "@/lib/github";
import { triggerVercelRevalidation } from "@/lib/vercel-revalidate";
import { promises as fs } from "fs";

/**
 * Upload API route
 * POST /api/admin/upload
 * 
 * Handles DOCX file upload, parsing, and persistence
 * Requires: authenticated session + trusted device
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED_MIME_TYPES = [
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/msword",
];

/**
 * Validate uploaded file
 */
function validateFile(
  file: File
): { valid: boolean; error?: string } {
  if (file.size > MAX_FILE_SIZE) {
    return {
      valid: false,
      error: `File size exceeds ${MAX_FILE_SIZE / 1024 / 1024}MB limit`,
    };
  }

  if (!ALLOWED_MIME_TYPES.includes(file.type)) {
    return {
      valid: false,
      error: "Invalid file type. Only .docx files are allowed.",
    };
  }

  return { valid: true };
}

export async function POST(req: NextRequest) {
  try {
    // Check authentication
    const session = await auth();
    if (!session?.user || !("id" in session.user)) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id as string;

    // Check device trust
    const deviceFingerprint = req.headers.get("x-device-fingerprint");
    if (!deviceFingerprint) {
      return NextResponse.json(
        { error: "Device fingerprint required" },
        { status: 400 }
      );
    }

    const isTrusted = await DeviceModel.isTrusted(userId, deviceFingerprint);
    if (!isTrusted) {
      return NextResponse.json(
        { error: "Device not trusted. Please register this device first." },
        { status: 403 }
      );
    }

    // Parse form data
    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json(
        { error: "No file provided" },
        { status: 400 }
      );
    }

    // Validate file
    const validation = validateFile(file);
    if (!validation.valid) {
      await UploadLogModel.create({
        userId,
        fileName: file.name,
        fileSize: file.size,
        parseWarnings: [],
        success: false,
        errorMessage: validation.error,
      });

      return NextResponse.json(
        { error: validation.error },
        { status: 400 }
      );
    }

    // Read file buffer
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Parse DOCX
    let parseResult;
    try {
      parseResult = await parseDocxToResume(buffer);
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Parsing failed";

      await UploadLogModel.create({
        userId,
        fileName: file.name,
        fileSize: file.size,
        parseWarnings: [
          {
            message: errorMessage,
            severity: "error",
          },
        ],
        success: false,
        errorMessage,
      });

      return NextResponse.json(
        {
          error: "Failed to parse document",
          parseWarnings: [
            {
              message: errorMessage,
              severity: "error",
            },
          ],
        },
        { status: 400 }
      );
    }

    // Return parse preview (client will confirm before saving)
    return NextResponse.json({
      success: true,
      resumeJson: parseResult.resumeJson,
      parseWarnings: parseResult.parseWarnings,
      preview: true, // Indicates this is a preview, not yet saved
    });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      {
        error: "Upload failed",
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}

