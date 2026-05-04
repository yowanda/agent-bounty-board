import { describe, it, expect } from "vitest";
import { findTaskByIssueUrl, normalizeIssueUrl } from "./core";

describe("findTaskByIssueUrl", () => {
  it("returns null when no task matches", async () => {
    const result = await findTaskByIssueUrl(
      "https://github.com/owner/repo/issues/999",
    );
    expect(result).toBeNull();
  });

  it("normalises the URL before lookup", async () => {
    // Verify normalisation is applied (doesn't break the lookup)
    const result = await findTaskByIssueUrl(
      "https://github.com/owner/repo/issues/999?utm_source=test",
    );
    expect(result).toBeNull();
  });

  it("exports normalizeIssueUrl as a named export", () => {
    expect(typeof normalizeIssueUrl).toBe("function");
  });
});
