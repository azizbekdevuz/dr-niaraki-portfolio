"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { generateDeviceFingerprint } from "@/lib/device-fingerprint-client";
import DeviceTrustBanner from "@/components/admin/DeviceTrustBanner";
import { Upload, FileText, AlertCircle, CheckCircle, Loader2 } from "lucide-react";
import { Resume, ParseWarning } from "@/types/resume";

export default function UploadPage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [parsing, setParsing] = useState(false);
  const [preview, setPreview] = useState<{
    resumeJson: Resume;
    parseWarnings: ParseWarning[];
  } | null>(null);
  const [publishing, setPublishing] = useState(false);
  const [error, setError] = useState("");
  const [deviceTrusted, setDeviceTrusted] = useState(false);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreview(null);
      setError("");
    }
  };

  const handleUpload = async () => {
    if (!file) {
      setError("Please select a file");
      return;
    }

    if (!deviceTrusted) {
      setError("Please trust this device first");
      return;
    }

    setUploading(true);
    setParsing(true);
    setError("");

    try {
      const fingerprint = generateDeviceFingerprint();
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/admin/upload", {
        method: "POST",
        headers: {
          "x-device-fingerprint": fingerprint,
        },
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Upload failed");
      }

      setPreview({
        resumeJson: data.resumeJson,
        parseWarnings: data.parseWarnings || [],
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
      setParsing(false);
    }
  };

  const handlePublish = async () => {
    if (!preview) {
      return;
    }

    setPublishing(true);
    setError("");

    try {
      const fingerprint = generateDeviceFingerprint();
      const response = await fetch("/api/admin/upload/publish", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-device-fingerprint": fingerprint,
        },
        body: JSON.stringify({
          resumeJson: preview.resumeJson,
          parseWarnings: preview.parseWarnings,
          fileName: file?.name || "resume.json",
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Publish failed");
      }

      // Redirect to admin dashboard
      router.push("/admin?published=true");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Publish failed");
    } finally {
      setPublishing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Upload Resume
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Upload a DOCX file to update your portfolio
          </p>
        </div>

        <DeviceTrustBanner onTrusted={() => setDeviceTrusted(true)} />

        {error && (
          <div
            className="mb-6 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-200 px-4 py-3 rounded flex items-center gap-2"
            role="alert"
          >
            <AlertCircle className="h-5 w-5" />
            <span>{error}</span>
          </div>
        )}

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
          <div className="mb-4">
            <label
              htmlFor="file-upload"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
            >
              Select DOCX File
            </label>
            <div className="flex items-center gap-4">
              <input
                ref={fileInputRef}
                id="file-upload"
                type="file"
                accept=".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                onChange={handleFileSelect}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded hover:bg-gray-200 dark:hover:bg-gray-600"
              >
                Choose File
              </button>
              {file && (
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {file.name} ({(file.size / 1024).toFixed(2)} KB)
                </span>
              )}
            </div>
          </div>

          <button
            onClick={handleUpload}
            disabled={!file || uploading || !deviceTrusted}
            className="w-full px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {uploading ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Uploading and parsing...
              </>
            ) : (
              <>
                <Upload className="h-5 w-5" />
                Upload & Parse
              </>
            )}
          </button>
        </div>

        {parsing && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <div className="flex items-center gap-3">
              <Loader2 className="h-5 w-5 animate-spin text-indigo-600" />
              <span className="text-gray-700 dark:text-gray-300">
                Parsing document...
              </span>
            </div>
          </div>
        )}

        {preview && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Parse Preview
                </h2>
                {preview.parseWarnings.length === 0 && (
                  <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
                    <CheckCircle className="h-5 w-5" />
                    <span className="text-sm font-medium">No warnings</span>
                  </div>
                )}
              </div>

              {preview.parseWarnings.length > 0 && (
                <div className="mb-4 space-y-2">
                  {preview.parseWarnings.map((warning, idx) => (
                    <div
                      key={idx}
                      className={`p-3 rounded flex items-start gap-2 ${
                        warning.severity === "error"
                          ? "bg-red-50 dark:bg-red-900/20 text-red-800 dark:text-red-200"
                          : warning.severity === "warning"
                          ? "bg-yellow-50 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-200"
                          : "bg-blue-50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-200"
                      }`}
                    >
                      <AlertCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
                      <div>
                        {warning.section && (
                          <p className="font-medium">Section: {warning.section}</p>
                        )}
                        <p className="text-sm">{warning.message}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="mb-4">
                <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Sections Found ({preview.resumeJson.sections.length})
                </h3>
                <ul className="list-disc list-inside space-y-1 text-sm text-gray-600 dark:text-gray-400">
                  {preview.resumeJson.sections.map((section) => (
                    <li key={section.id}>
                      {section.title} ({section.type})
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={handlePublish}
                  disabled={publishing}
                  className="flex-1 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {publishing ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Publishing...
                    </>
                  ) : (
                    <>
                      <CheckCircle className="h-5 w-5" />
                      Publish Resume
                    </>
                  )}
                </button>
                <button
                  onClick={() => {
                    setPreview(null);
                    setFile(null);
                    if (fileInputRef.current) {
                      fileInputRef.current.value = "";
                    }
                  }}
                  className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded font-medium hover:bg-gray-300 dark:hover:bg-gray-600"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

