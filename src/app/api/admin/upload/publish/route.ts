import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { DeviceModel } from "@/models/Device";
import { UploadLogModel } from "@/models/UploadLog";
import { commitFileToGitHub, getGitHubConfig } from "@/lib/github";
import { triggerVercelRevalidation } from "@/lib/vercel-revalidate";
import { promises as fs } from "fs";
import { Resume } from "@/types/resume";

/**
 * Publish API route
 * POST /api/admin/upload/publish
 * 
 * Saves the parsed resume JSON after client confirmation
 */

// Explicitly use Node.js runtime (not Edge) since we use MongoDB
export const runtime = "nodejs";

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
        { error: "Device not trusted" },
        { status: 403 }
      );
    }

    // Get resume JSON from request
    const body = await req.json();
    const { resumeJson, parseWarnings, fileName } = body;

    if (!resumeJson) {
      return NextResponse.json(
        { error: "Resume JSON is required" },
        { status: 400 }
      );
    }

    // Validate resume structure
    try {
      const { ResumeSchema } = await import("@/types/resume");
      ResumeSchema.parse(resumeJson);
    } catch (validationError) {
      return NextResponse.json(
        {
          error: "Invalid resume structure",
          details: validationError,
        },
        { status: 400 }
      );
    }

    // Save to GitHub or local file
    const githubConfig = getGitHubConfig();
    if (githubConfig) {
      // Save to GitHub
      const jsonContent = JSON.stringify(resumeJson, null, 2);
      const commitMessage = `Auto-update resume: ${new Date().toISOString()}`;

      await commitFileToGitHub(
        "datasets/resume.json",
        jsonContent,
        commitMessage,
        githubConfig
      );
    } else {
      // Fallback: save to local file
      const jsonContent = JSON.stringify(resumeJson, null, 2);
      const datasetsDir = process.cwd() + "/datasets";
      await fs.mkdir(datasetsDir, { recursive: true });
      await fs.writeFile(
        datasetsDir + "/resume.json",
        jsonContent,
        "utf-8"
      );
    }

    // Trigger revalidation
    const paths = ["/", ...resumeJson.sections.map((s: Resume["sections"][0]) => `/${s.id}`)];
    await triggerVercelRevalidation(paths);

    // Log successful upload
    await UploadLogModel.create({
      userId,
      fileName: fileName || "resume.json",
      fileSize: JSON.stringify(resumeJson).length,
      parseWarnings: parseWarnings || [],
      success: true,
    });

    return NextResponse.json({
      success: true,
      message: "Resume published successfully",
    });
  } catch (error) {
    console.error("Publish error:", error);
    return NextResponse.json(
      {
        error: "Failed to publish resume",
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}

