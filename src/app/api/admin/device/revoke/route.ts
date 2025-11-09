import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { DeviceModel } from "@/models/Device";

/**
 * API route to revoke device trust
 * POST /api/admin/device/revoke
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
    const { deviceId } = body;

    if (!deviceId) {
      return NextResponse.json(
        { error: "Device ID is required" },
        { status: 400 }
      );
    }

    await DeviceModel.revoke(deviceId, userId);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Device revoke error:", error);
    return NextResponse.json(
      { error: "Failed to revoke device" },
      { status: 500 }
    );
  }
}

