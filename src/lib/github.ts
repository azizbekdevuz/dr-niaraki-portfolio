import { Octokit } from "@octokit/rest";

/**
 * GitHub API integration for committing resume JSON
 * Commits parsed resume data to datasets/resume.json in the repository
 * 
 * Reference: https://github.com/octokit/rest.js
 */

interface GitHubConfig {
  token: string;
  owner: string;
  repo: string;
  branch?: string;
}

/**
 * Commit file to GitHub repository
 */
export async function commitFileToGitHub(
  path: string,
  content: string,
  message: string,
  config: GitHubConfig
): Promise<void> {
  const octokit = new Octokit({
    auth: config.token,
  });

  const branch = config.branch || "main";

  try {
    // Get current file SHA if it exists
    let sha: string | undefined;
    try {
      const { data } = await octokit.repos.getContent({
        owner: config.owner,
        repo: config.repo,
        path,
        ref: branch,
      });

      if (Array.isArray(data)) {
        throw new Error("Path is a directory, not a file");
      }

      if ("sha" in data) {
        sha = data.sha;
      }
    } catch (error: unknown) {
      // File doesn't exist yet, that's okay
      if ((error as { status?: number }).status !== 404) {
        throw error;
      }
    }

    // Encode content to base64
    const encodedContent = Buffer.from(content, "utf-8").toString("base64");

    // Create or update file
    await octokit.repos.createOrUpdateFileContents({
      owner: config.owner,
      repo: config.repo,
      path,
      message,
      content: encodedContent,
      branch,
      sha, // Include SHA if updating existing file
    });
  } catch (error) {
    console.error("GitHub commit error:", error);
    throw new Error(
      `Failed to commit file to GitHub: ${error instanceof Error ? error.message : "Unknown error"}`
    );
  }
}

/**
 * Get GitHub config from environment variables
 */
export function getGitHubConfig(): GitHubConfig | null {
  if (!process.env.GITHUB_TOKEN) {
    return null;
  }

  // Parse owner/repo from GITHUB_REPO if set, or use separate vars
  let owner: string;
  let repo: string;

  if (process.env.GITHUB_REPO) {
    const [repoOwner, repoName] = process.env.GITHUB_REPO.split("/");
    owner = repoOwner;
    repo = repoName;
  } else if (process.env.GITHUB_REPO_OWNER && process.env.GITHUB_REPO_NAME) {
    owner = process.env.GITHUB_REPO_OWNER;
    repo = process.env.GITHUB_REPO_NAME;
  } else {
    return null;
  }

  return {
    token: process.env.GITHUB_TOKEN,
    owner,
    repo,
    branch: process.env.GITHUB_BRANCH || "main",
  };
}

