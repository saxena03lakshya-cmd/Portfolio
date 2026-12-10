import { fetchGitHubContributions } from "@/lib/github";
import { PROFILE } from "@/content/content";
import { GambitShell } from "@/components/gambit/GambitShell";

export default async function HomePage() {
  const { days, source } = await fetchGitHubContributions(PROFILE.githubUsername);
  return <GambitShell contributions={days} contributionSource={source} />;
}
