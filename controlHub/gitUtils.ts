import { execSync } from 'child_process';
import dotenv from 'dotenv';
import { api } from './apiUtils';

dotenv.config();

export interface GitContext {
  repositoryId: string;
  repositoryName: string;
  branch: string;
  owner: string;
}

/**
 * Parses a git remote URL to extract owner and repo name.
 * Supports both HTTPS and SSH formats:
 * - https://github.com/owner/repo.git
 * - git@github.com:owner/repo.git
 */
function parseGitRemoteUrl(remoteUrl: string): { owner: string; repo: string } {

  const response = {
    owner: '',
    repo: ''
  }  
  // Remove trailing .git if present
  const cleanUrl = remoteUrl.replace(/\.git$/, '');
  
  // Match HTTPS format: https://github.com/owner/repo
  const httpsMatch = cleanUrl.match(/https?:\/\/[^\/]+\/([^\/]+)\/([^\/]+)/);
  if (httpsMatch) {
    return { owner: httpsMatch[1], repo: httpsMatch[2] };
  }
  
  // Match SSH format: git@github.com:owner/repo
  const sshMatch = cleanUrl.match(/git@[^:]+:([^\/]+)\/(.+)/);
  if (sshMatch) {
    response.owner = sshMatch[1];
    response.repo = sshMatch[2];
  }
  
  return response
}

// This function retrieves the current git context, including the repository ID, branch name, and commit SHA.
// It uses the GitHub API to fetch the repository ID based on the owner and repo name extracted from the git remote URL.
export async function getGitContext(access_token: string): Promise<GitContext> {
  const branch = execSync('git rev-parse --abbrev-ref HEAD').toString().trim() || 'unknown-branch';
  
  // Get owner and repo from git remote URL
  const remoteUrl = execSync('git config --get remote.origin.url').toString().trim();
  const { owner, repo } = parseGitRemoteUrl(remoteUrl);

  const body = {
    "owner": owner,
    "name": repo
  }
  const response = await api.post('/repository/get', access_token , body);
  const repoData = await response?.data;
  return {
    repositoryId: repoData?.id?.toString() || "0",
    repositoryName: repo,
    branch,
    owner: owner || 'unknown-owner'
  };
}
