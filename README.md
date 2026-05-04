# agent-bounty-board

Fix for [TaskBounty bounty](https://www.task-bounty.com/tasks/bug-findtaskbyissueurl-url-normalisation-regex-str-hzqkcp): **Bug: findTaskByIssueUrl URL normalisation regex strips entire path**

## The Bug

In `src/lib/attempts/core.ts` (line 70), the regex `/[/?#].*$/` uses a character class `[/?#]` that matches **any** of `/`, `?`, or `#`. Since every URL contains `/` right after the scheme (`https://`), the regex matches at position 6 and strips the entire path:

```
"https://github.com/owner/repo/issues/123".replace(/[/?#].*$/, "")
→ "https:"
```

## The Fix

Remove `/` from the character class: `[/?#]` → `[?#]`

Extract a `normalizeIssueUrl(url: string): string` helper:

```ts
export function normalizeIssueUrl(url: string): string {
  return url.replace(/[?#].*$/, "").replace(/\/$/, "");
}
```

## Run Tests

```sh
npm install
npm test
```

All 7 tests pass (4 normalizeIssueUrl unit tests + 3 smoke tests).
