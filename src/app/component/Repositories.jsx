"use client";

import axios from "axios";
import React, { useEffect, useState } from "react";
import Link from "next/link";

export default function Repositories({ username }) {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function getRepos() {
    try {
      setLoading(true);
      setError("");

      const repositories = await axios.get(
        `https://api.github.com/users/${username}/repos?per_page=100&sort=updated`,
      );

      setRepos(repositories.data);
      console.log(repositories.data);
    } catch (error) {
      setError("Failed to fetch repositories");
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (username) {
      getRepos();
    }
  }, [username]);

  return (
    <div className="z-20 w-full sm:min-w-6xl max-w-6xl rounded border border-white/10 bg-black p-6 md:p-10 text-white shadow-2xl mb-10 ">
      <h2>Top repositories</h2>

      <p className="text-white/50 mb-4">
        Ranked public repositories with reach, reuse, maintenance, and licensing
        context.
      </p>

    
<div className="w-full overflow-x-auto rounded-xl border border-white/10">

  <table className="w-full min-w-[700px] text-left ">

    <thead className="bg-white/[0.03] text-xs uppercase tracking-wider text-white/40">
      <tr>
        <th className="px-5 py-4">Repository</th>
        <th className="px-5 py-4">Language</th>
        <th className="px-5 py-4">Stars/Forks</th>
        <th className="px-5 py-4">created at</th>
        <th className="px-5 py-4">last update</th>
      </tr>
    </thead>

    <tbody className="divide-y divide-white/5">
      {repos.map((repo) => (
        <tr
          key={repo.id}
          className="transition hover:bg-white/[0.04]"
        >
          <td className="px-5 py-4">
            <Link
              href={repo.html_url}
              target="_blank"
              className="font-semibold text-emerald-400 hover:underline"
            >
              {repo.name}
            </Link>

            <p className="mt-1 max-w-xs truncate text-xs text-white/40">
              {repo.description || "No description"}
            </p>
          </td>

          <td className="px-5 py-4 text-sm text-white/70">
            {repo.language || "—"}
          </td>

          <td className="px-5 py-4 text-sm text-white/70">
            {repo.stargazers_count+ "/" + repo.forks_count}
          </td>

          <td className="px-5 py-4 text-sm text-white/70">
             {new Date(repo.created_at).toLocaleDateString(
    "en-US",
    {
      day: "numeric",
      month: "short",
      year: "numeric",
    }
  )}
          </td>

          <td className="px-5 py-4 text-sm text-white/70">
          {new Date(repo.pushed_at).toLocaleDateString(
    "en-US",
    {
      day: "numeric",
      month: "short",
      year: "numeric",
    }
  )}
          </td>
        </tr>
      ))}
    </tbody>

  </table>
</div>

    </div>
  );
}
