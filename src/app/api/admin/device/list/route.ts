import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { DeviceModel } from "@/models/Device";

/**
 * API route to get list of trusted devices
 * GET /api/admin/device/list
 */

// Explicitly use Node.js runtime (not Edge) since we use MongoDB
export const runtime = "nodejs";

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user || !("id" in session.user)) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id as string;
    const devices = await DeviceModel.getTrustedDevices(userId);

    return NextResponse.json({
      devices: devices.map((device) => ({
        id: device._id?.toString(),
        lastKnownIp: device.lastKnownIp,
        userAgent: device.userAgent,
        createdAt: device.createdAt,
        lastUsedAt: device.lastUsedAt,
      })),
    });
  } catch (error) {
    console.error("Device list error:", error);
    return NextResponse.json(
      { error: "Failed to get devices" },
      { status: 500 }
    );
  }
}

