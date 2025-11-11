import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { UploadLogModel } from "@/models/UploadLog";
import Link from "next/link";
import { Upload, FileText, Clock } from "lucide-react";

// Explicitly use Node.js runtime (not Edge) since we use MongoDB
export const runtime = "nodejs";

export default async function AdminPage() {
  const session = await auth();

  if (!session?.user || !("id" in session.user)) {
    redirect("/admin/login");
  }

  const userId = session.user.id as string;

  // Get recent uploads
  const recentUploads = await UploadLogModel.getRecent(userId, 5);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Admin Dashboard
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Welcome back, {session.user.email}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <Link
            href="/admin/upload"
            className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-indigo-100 dark:bg-indigo-900/20 rounded-lg">
                <Upload className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Upload Resume
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Upload and parse a new DOCX file
                </p>
              </div>
            </div>
          </Link>

          <Link
            href="/admin/devices"
            className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-lg">
                <FileText className="h-6 w-6 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Manage Devices
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  View and revoke trusted devices
                </p>
              </div>
            </div>
          </Link>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Recent Uploads
            </h2>
          </div>
          <div className="divide-y divide-gray-200 dark:divide-gray-700">
            {recentUploads.length === 0 ? (
              <div className="px-6 py-8 text-center text-gray-500 dark:text-gray-400">
                No uploads yet. Upload your first resume to get started.
              </div>
            ) : (
              recentUploads.map((upload) => (
                <div
                  key={upload._id?.toString()}
                  className="px-6 py-4 flex items-center justify-between"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`p-2 rounded ${
                        upload.success
                          ? "bg-green-100 dark:bg-green-900/20"
                          : "bg-red-100 dark:bg-red-900/20"
                      }`}
                    >
                      {upload.success ? (
                        <FileText className="h-5 w-5 text-green-600 dark:text-green-400" />
                      ) : (
                        <Clock className="h-5 w-5 text-red-600 dark:text-red-400" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {upload.fileName}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {(upload.fileSize / 1024).toFixed(2)} KB
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {new Date(upload.createdAt).toLocaleDateString()}
                    </p>
                    {upload.parseWarnings.length > 0 && (
                      <p className="text-xs text-yellow-600 dark:text-yellow-400">
                        {upload.parseWarnings.length} warning(s)
                      </p>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

