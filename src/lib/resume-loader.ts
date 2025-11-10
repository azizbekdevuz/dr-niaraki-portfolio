import { Resume } from "@/types/resume";

/**
 * Load resume data from API
 * Can be used in both server and client components
 */
export async function loadResume(): Promise<Resume> {
  const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";
  const response = await fetch(`${baseUrl}/api/resume`, {
    next: { revalidate: 60 }, // Revalidate every 60 seconds
  });

  if (!response.ok) {
    throw new Error("Failed to load resume");
  }

  return response.json();
}

