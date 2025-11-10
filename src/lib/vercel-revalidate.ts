/**
 * Vercel on-demand revalidation
 * Triggers Next.js to rebuild pages after resume update
 * 
 * Reference: https://nextjs.org/docs/app/api-reference/functions/revalidatePath
 */

/**
 * Trigger Vercel revalidation via webhook
 */
export async function triggerVercelRevalidation(
  paths: string[] = ["/"]
): Promise<void> {
  const secret = process.env.VERCEL_REVALIDATE_SECRET;
  const url = process.env.VERCEL_REVALIDATE_URL || process.env.VERCEL_URL;

  if (!secret || !url) {
    console.warn(
      "Vercel revalidation not configured. Set VERCEL_REVALIDATE_SECRET and VERCEL_REVALIDATE_URL"
    );
    return;
  }

  try {
    // Call revalidate API route if it exists, or use webhook
    const revalidateUrl = `${url}/api/revalidate?secret=${secret}`;

    const response = await fetch(revalidateUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ paths }),
    });

    if (!response.ok) {
      throw new Error(`Revalidation failed: ${response.statusText}`);
    }
  } catch (error) {
    console.error("Vercel revalidation error:", error);
    // Don't throw - revalidation failure shouldn't break the upload
  }
}

