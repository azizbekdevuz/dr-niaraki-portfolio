/**
 * Client-side device fingerprinting utilities
 * Must only be imported in client components
 */

export interface DeviceFingerprintData {
  userAgent: string;
  platform: string;
  language: string;
  screenResolution?: string;
  timezone?: string;
  localStorageId?: string;
}

/**
 * Generate device fingerprint on client side
 * Should be called from browser
 */
export function generateDeviceFingerprint(): string {
  if (typeof window === "undefined") {
    throw new Error("Device fingerprinting must be called from client side");
  }

  // Get or create localStorage ID
  let localStorageId = localStorage.getItem("deviceId");
  if (!localStorageId) {
    localStorageId = crypto.randomUUID();
    localStorage.setItem("deviceId", localStorageId);
  }

  const fingerprint: DeviceFingerprintData = {
    userAgent: navigator.userAgent,
    platform: navigator.platform,
    language: navigator.language,
    screenResolution: `${screen.width}x${screen.height}`,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    localStorageId,
  };

  // Create a deterministic string from fingerprint data
  const fingerprintString = JSON.stringify(fingerprint);
  return btoa(fingerprintString); // Base64 encode for transmission
}

