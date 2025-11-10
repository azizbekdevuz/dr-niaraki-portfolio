import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import { join } from "path";
import { Resume } from "@/types/resume";

/**
 * API route to fetch resume data
 * GET /api/resume
 * 
 * Returns the canonical resume JSON from datasets/resume.json
 */
export async function GET() {
  try {
    // Try to read from local file first
    const filePath = join(process.cwd(), "datasets", "resume.json");
    
    try {
      const fileContents = await fs.readFile(filePath, "utf-8");
      const resume: Resume = JSON.parse(fileContents);
      
      return NextResponse.json(resume, {
        headers: {
          "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
        },
      });
    } catch (fileError) {
      // File doesn't exist or can't be read
      // Return empty resume structure
      const emptyResume: Resume = {
        version: "1.0.0",
        lastUpdated: new Date().toISOString(),
        sections: [],
      };
      
      return NextResponse.json(emptyResume);
    }
  } catch (error) {
    console.error("Error fetching resume:", error);
    return NextResponse.json(
      {
        error: "Failed to fetch resume",
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}

