import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { DeviceModel } from "@/models/Device";
import { getClientIp } from "@/lib/device-fingerprint";

/**
 * API route to check if device is trusted
 * POST /api/admin/device/check
 */

// Explicitly use Node.js runtime (not Edge) since we use MongoDB
export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user || !("id" in session.user)) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id as string;

    const body = await req.json();
    const { deviceFingerprint } = body;

    if (!deviceFingerprint) {
      return NextResponse.json(
        { error: "Device fingerprint is required" },
        { status: 400 }
      );
    }

    const isTrusted = await DeviceModel.isTrusted(userId, deviceFingerprint);

    if (isTrusted) {
      const ip = getClientIp(req);
      await DeviceModel.updateLastUsed(userId, deviceFingerprint, ip);
    }

    return NextResponse.json({ trusted: isTrusted });
  } catch (error) {
    console.error("Device check error:", error);
    return NextResponse.json(
      { error: "Failed to check device" },
      { status: 500 }
    );
  }
}

