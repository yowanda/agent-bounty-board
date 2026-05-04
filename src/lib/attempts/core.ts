/**
 * Attempts module — handles task lookups by GitHub issue URL.
 */

interface Task {
  id: string;
  issue_url: string;
  title: string;
}

// Simulated Supabase client for demonstration
const supabase = {
  from: (table: string) => ({
    select: (fields: string) => ({
      or: (filter: string) => ({
        maybeSingle: async (): Promise<{ data: Task | null }> => ({
          data: null,
        }),
      }),
    }),
  }),
};

/**
 * Strip trailing slashes, query strings (?…), and fragments (#…)
 * from a GitHub issue URL while preserving the path.
 *
 * The original regex [/?#] incorrectly matched the first / in
 * https://…, collapsing the entire path to "https:".
 */
export function normalizeIssueUrl(url: string): string {
  return url.replace(/[?#].*$/, "").replace(/\/$/, "");
}

/**
 * Look up a task by its GitHub issue URL.
 *
 * Normalises the URL first so that trailing slashes, query strings,
 * and fragment identifiers do not prevent a match.
 */
export async function findTaskByIssueUrl(
  issueUrl: string,
): Promise<Task | null> {
  // First try an exact match
  const { data: exact } = await supabase
    .from("tasks")
    .select("*")
    .or(`issue_url.eq.${issueUrl}`)
    .maybeSingle();

  if (exact) return exact;

  // Strip trailing slashes or query strings for normalisation
  const normalised = normalizeIssueUrl(issueUrl);

  const { data: fallback } = await supabase
    .from("tasks")
    .select("*")
    .or(`issue_url.eq.${normalised}`)
    .maybeSingle();

  return fallback;
}
