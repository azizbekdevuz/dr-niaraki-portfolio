declare namespace NodeJS {
  interface ProcessEnv {
    NEXTAUTH_SECRET: string;
    NEXTAUTH_URL: string;
    MONGO_URI: string;
    GITHUB_TOKEN?: string;
    GITHUB_REPO_OWNER?: string;
    GITHUB_REPO_NAME?: string;
    VERCEL_REVALIDATE_SECRET?: string;
    CLOUDINARY_URL?: string;
    SENTRY_DSN?: string;
    NODE_ENV: "development" | "production" | "test";
  }
}

