"use client";

import { useState, useEffect } from "react";
import { generateDeviceFingerprint } from "@/lib/device-fingerprint-client";
import { X, Shield } from "lucide-react";

interface DeviceTrustBannerProps {
  onTrusted: () => void;
}

export default function DeviceTrustBanner({ onTrusted }: DeviceTrustBannerProps) {
  const [checking, setChecking] = useState(true);
  const [isTrusted, setIsTrusted] = useState(false);
  const [registering, setRegistering] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    checkDeviceTrust();
  }, []);

  const checkDeviceTrust = async () => {
    try {
      const fingerprint = generateDeviceFingerprint();
      const response = await fetch("/api/admin/device/check", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-device-fingerprint": fingerprint,
        },
        body: JSON.stringify({ deviceFingerprint: fingerprint }),
      });

      const data = await response.json();
      if (data.trusted) {
        setIsTrusted(true);
        onTrusted();
      }
    } catch (err) {
      console.error("Device check error:", err);
    } finally {
      setChecking(false);
    }
  };

  const registerDevice = async () => {
    setRegistering(true);
    setError("");

    try {
      const fingerprint = generateDeviceFingerprint();
      const response = await fetch("/api/admin/device/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-device-fingerprint": fingerprint,
        },
        body: JSON.stringify({ deviceFingerprint: fingerprint }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to register device");
      }

      setIsTrusted(true);
      onTrusted();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to register device");
    } finally {
      setRegistering(false);
    }
  };

  if (checking) {
    return (
      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-200 px-4 py-3 rounded flex items-center gap-2">
        <Shield className="h-5 w-5 animate-pulse" />
        <span>Checking device trust...</span>
      </div>
    );
  }

  if (isTrusted) {
    return null;
  }

  return (
    <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 text-yellow-800 dark:text-yellow-200 px-4 py-3 rounded flex items-center justify-between gap-4">
      <div className="flex items-center gap-2 flex-1">
        <Shield className="h-5 w-5" />
        <div>
          <p className="font-medium">Device Not Trusted</p>
          <p className="text-sm">
            Please register this device to access admin features.
          </p>
          {error && (
            <p className="text-sm text-red-600 dark:text-red-400 mt-1">{error}</p>
          )}
        </div>
      </div>
      <button
        onClick={registerDevice}
        disabled={registering}
        className="px-4 py-2 bg-yellow-600 hover:bg-yellow-700 text-white rounded text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {registering ? "Registering..." : "Trust This Device"}
      </button>
    </div>
  );
}

