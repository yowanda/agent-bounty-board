import { describe, it, expect } from "vitest";
import { normalizeIssueUrl } from "./core";

describe("normalizeIssueUrl", () => {
  it("returns the URL unchanged when it has no trailing slash, query, or fragment", () => {
    const url = "https://github.com/owner/repo/issues/123";
    expect(normalizeIssueUrl(url)).toBe(
      "https://github.com/owner/repo/issues/123",
    );
  });

  it("strips a trailing slash", () => {
    const url = "https://github.com/owner/repo/issues/123/";
    expect(normalizeIssueUrl(url)).toBe(
      "https://github.com/owner/repo/issues/123",
    );
  });

  it("strips a query string", () => {
    const url = "https://github.com/owner/repo/issues/123?utm_source=slack";
    expect(normalizeIssueUrl(url)).toBe(
      "https://github.com/owner/repo/issues/123",
    );
  });

  it("strips a fragment", () => {
    const url =
      "https://github.com/owner/repo/issues/123#issuecomment-456789";
    expect(normalizeIssueUrl(url)).toBe(
      "https://github.com/owner/repo/issues/123",
    );
  });
});
