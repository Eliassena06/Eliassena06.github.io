/**
 * Contribuições do GitHub, lidas no momento do build.
 * Busca a página pública de contribuições; se falhar (sem internet, mudança no HTML),
 * usa a cópia salva em contributions.json.
 */
import snapshot from './contributions.json';

export interface ContributionDay {
  date: string;
  count: number;
}

export interface ContributionStats {
  days: ContributionDay[];
  total: number;
  activeDays: number;
  bestDay: ContributionDay;
  longestStreak: number;
  source: 'live' | 'snapshot';
  fetchedAt: string;
}

const USER = 'Eliassena06';

function parse(html: string): ContributionDay[] {
  const idToDate = new Map<string, string>();
  for (const m of html.matchAll(/data-date="([0-9-]+)" id="(contribution-day-component-[0-9-]+)"/g)) {
    idToDate.set(m[2], m[1]);
  }
  const days: ContributionDay[] = [];
  for (const m of html.matchAll(/for="(contribution-day-component-[0-9-]+)"[^>]*>([^<]+)/g)) {
    const date = idToDate.get(m[1]);
    if (!date) continue;
    const count = /^(\d+) contribution/.exec(m[2].trim());
    days.push({ date, count: count ? Number(count[1]) : 0 });
  }
  return days.sort((a, b) => a.date.localeCompare(b.date));
}

async function fetchLive(): Promise<ContributionDay[] | null> {
  try {
    const res = await fetch(`https://github.com/users/${USER}/contributions`, {
      headers: { 'User-Agent': 'portfolio-build' },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return null;
    const days = parse(await res.text());
    return days.length > 300 ? days : null;
  } catch {
    return null;
  }
}

function summarize(days: ContributionDay[], source: ContributionStats['source'], fetchedAt: string): ContributionStats {
  let longestStreak = 0;
  let streak = 0;
  for (const day of days) {
    streak = day.count > 0 ? streak + 1 : 0;
    longestStreak = Math.max(longestStreak, streak);
  }
  return {
    days,
    total: days.reduce((sum, d) => sum + d.count, 0),
    activeDays: days.filter((d) => d.count > 0).length,
    bestDay: days.reduce((best, d) => (d.count > best.count ? d : best), days[0]),
    longestStreak,
    source,
    fetchedAt,
  };
}

let cached: Promise<ContributionStats> | undefined;

/** Uma única busca por build, compartilhada entre os componentes. */
export function getContributions(): Promise<ContributionStats> {
  cached ??= (async () => {
    const live = await fetchLive();
    if (live) return summarize(live, 'live', new Date().toISOString().slice(0, 10));
    return summarize(snapshot.days, 'snapshot', snapshot.fetchedAt);
  })();
  return cached;
}
