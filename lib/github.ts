export interface ContributionDay {
  date: string;
  level: number;
}

/**
 * Fetches Lakshya's real GitHub contribution matrix at build/SSR time,
 * with a clean deterministic fallback if offline.
 */
export async function fetchGitHubContributions(username: string): Promise<{
  days: ContributionDay[];
  source: "live" | "fallback";
}> {
  try {
    const res = await fetch(`https://github.com/users/${username}/contributions`, {
      headers: { "User-Agent": "NextJS-Portfolio-Builder" },
      next: { revalidate: 3600 },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const html = await res.text();
    const matches = Array.from(
      html.matchAll(/data-date="([^"]+)"[^>]*data-level="(\d)"/g)
    );
    if (matches.length > 0) {
      const days = matches
        .map((m) => ({ date: m[1], level: Number(m[2]) }))
        .sort((a, b) => a.date.localeCompare(b.date));
      return { days, source: "live" };
    }
  } catch {
    // Offline or rate-limited fallback
  }

  const fallback: ContributionDay[] = Array.from({ length: 140 }, (_, i) => ({
    date: `day-${i}`,
    level: (i * 7) % 11 === 0 ? 3 : (i * 3) % 7 === 0 ? 2 : i % 5 === 0 ? 1 : 0,
  }));
  return { days: fallback, source: "fallback" };
}
