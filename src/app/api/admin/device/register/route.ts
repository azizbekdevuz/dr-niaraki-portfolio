import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { DeviceModel } from "@/models/Device";
import { getClientIp } from "@/lib/device-fingerprint";

/**
 * API route to register/trust a device
 * POST /api/admin/device/register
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

    const ip = getClientIp(req);
    const userAgent = req.headers.get("user-agent") || undefined;

    const device = await DeviceModel.register({
      userId,
      deviceFingerprint,
      ip,
      userAgent,
    });

    return NextResponse.json({
      success: true,
      deviceId: device._id?.toString(),
    });
  } catch (error) {
    console.error("Device registration error:", error);
    return NextResponse.json(
      { error: "Failed to register device" },
      { status: 500 }
    );
  }
}

