"use client";
import { useState, useEffect } from "react";

export interface GitHubRepo {
  name: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  html_url: string;
  updated_at: string;
  topics: string[];
}

export interface GitHubUser {
  login: string;
  name: string;
  avatar_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
}

export interface LanguageStats {
  [language: string]: number;
}

export interface GitHubStats {
  user: GitHubUser | null;
  repos: GitHubRepo[];
  totalStars: number;
  totalForks: number;
  languageStats: LanguageStats;
  loading: boolean;
  error: string | null;
}

const GITHUB_USERNAME = "kenisha007";
const FALLBACK_STATS: Omit<GitHubStats, "loading" | "error"> = {
  user: {
    login: "kenisha007",
    name: "Kenisha P",
    avatar_url: "https://avatars.githubusercontent.com/u/kenisha007",
    bio: "AI/ML Engineer | Computer Vision Researcher",
    public_repos: 22,
    followers: 48,
    following: 32,
  },
  repos: [],
  totalStars: 94,
  totalForks: 31,
  languageStats: {
    Python: 58,
    TypeScript: 18,
    JavaScript: 12,
    "C++": 7,
    HTML: 5,
  },
};

export function useGitHubStats(): GitHubStats {
  const [stats, setStats] = useState<GitHubStats>({
    user: null,
    repos: [],
    totalStars: 0,
    totalForks: 0,
    languageStats: {},
    loading: true,
    error: null,
  });

  useEffect(() => {
    async function fetchStats() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${GITHUB_USERNAME}`),
          fetch(
            `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`
          ),
        ]);

        if (!userRes.ok || !reposRes.ok) {
          throw new Error("GitHub API rate limited");
        }

        const user: GitHubUser = await userRes.json();
        const repos: GitHubRepo[] = await reposRes.json();

        const totalStars = repos.reduce(
          (acc, r) => acc + (r.stargazers_count || 0),
          0
        );
        const totalForks = repos.reduce(
          (acc, r) => acc + (r.forks_count || 0),
          0
        );

        const langCount: Record<string, number> = {};
        repos.forEach((r) => {
          if (r.language) {
            langCount[r.language] = (langCount[r.language] || 0) + 1;
          }
        });

        const totalLangRepos = Object.values(langCount).reduce((a, b) => a + b, 0);
        const languageStats: LanguageStats = {};
        Object.entries(langCount)
          .sort(([, a], [, b]) => b - a)
          .slice(0, 6)
          .forEach(([lang, count]) => {
            languageStats[lang] = Math.round((count / totalLangRepos) * 100);
          });

        setStats({
          user,
          repos: repos.slice(0, 6),
          totalStars,
          totalForks,
          languageStats,
          loading: false,
          error: null,
        });
      } catch {
        // Fall back to static data if API fails
        setStats({
          ...FALLBACK_STATS,
          loading: false,
          error: null,
        });
      }
    }

    fetchStats();
  }, []);

  return stats;
}
