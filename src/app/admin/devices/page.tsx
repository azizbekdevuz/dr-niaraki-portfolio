"use client";

import { useState, useEffect } from "react";
import { generateDeviceFingerprint } from "@/lib/device-fingerprint-client";
import { Trash2, Shield, Loader2 } from "lucide-react";

interface Device {
  id: string;
  lastKnownIp: string;
  userAgent?: string;
  createdAt: string;
  lastUsedAt: string;
}

export default function DevicesPage() {
  const [devices, setDevices] = useState<Device[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [revoking, setRevoking] = useState<string | null>(null);

  useEffect(() => {
    loadDevices();
  }, []);

  const loadDevices = async () => {
    try {
      const response = await fetch("/api/admin/device/list");
      if (!response.ok) {
        throw new Error("Failed to load devices");
      }
      const data = await response.json();
      setDevices(data.devices);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load devices");
    } finally {
      setLoading(false);
    }
  };

  const revokeDevice = async (deviceId: string) => {
    if (!confirm("Are you sure you want to revoke this device?")) {
      return;
    }

    setRevoking(deviceId);
    try {
      const fingerprint = generateDeviceFingerprint();
      const response = await fetch("/api/admin/device/revoke", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-device-fingerprint": fingerprint,
        },
        body: JSON.stringify({ deviceId }),
      });

      if (!response.ok) {
        throw new Error("Failed to revoke device");
      }

      // Reload devices
      await loadDevices();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to revoke device");
    } finally {
      setRevoking(null);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Trusted Devices
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Manage devices that have access to your admin account
          </p>
        </div>

        {error && (
          <div
            className="mb-6 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-200 px-4 py-3 rounded"
            role="alert"
          >
            {error}
          </div>
        )}

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
          {devices.length === 0 ? (
            <div className="px-6 py-8 text-center text-gray-500 dark:text-gray-400">
              No trusted devices found.
            </div>
          ) : (
            <div className="divide-y divide-gray-200 dark:divide-gray-700">
              {devices.map((device) => (
                <div
                  key={device.id}
                  className="px-6 py-4 flex items-center justify-between"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div className="p-2 bg-green-100 dark:bg-green-900/20 rounded-lg">
                      <Shield className="h-5 w-5 text-green-600 dark:text-green-400" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900 dark:text-white">
                        {device.userAgent || "Unknown Device"}
                      </p>
                      <div className="mt-1 text-sm text-gray-600 dark:text-gray-400 space-y-1">
                        <p>IP: {device.lastKnownIp}</p>
                        <p>
                          Last used: {new Date(device.lastUsedAt).toLocaleString()}
                        </p>
                        <p>
                          Registered: {new Date(device.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => revokeDevice(device.id)}
                    disabled={revoking === device.id}
                    className="p-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded disabled:opacity-50 disabled:cursor-not-allowed"
                    aria-label="Revoke device"
                  >
                    {revoking === device.id ? (
                      <Loader2 className="h-5 w-5 animate-spin" />
                    ) : (
                      <Trash2 className="h-5 w-5" />
                    )}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

