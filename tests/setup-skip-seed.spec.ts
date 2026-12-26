import { SELF } from "cloudflare:test";
import { describe, expect, it } from "vitest";

function extractSessionCookie(resp: Response): string {
  const raw = resp.headers.get("set-cookie") ?? "";
  const match = raw.match(/spensada_session=([^;]+)/);
  return match ? `spensada_session=${match[1]}` : "";
}

async function apiJson<T = unknown>(
  path: string,
  options: RequestInit & { cookie?: string } = {},
): Promise<{
  status: number;
  body: { ok: boolean; data?: T; error?: { code: string; message: string } };
}> {
  const headers = new Headers(options.headers);
  if (options.cookie) headers.set("Cookie", options.cookie);
  if (options.body && typeof options.body === "string" && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  const resp = await SELF.fetch(`https://spensadahub.example${path}`, {
    ...options,
    headers,
  });
  const body = (await resp.json()) as {
    ok: boolean;
    data?: T;
    error?: { code: string; message: string };
  };
  return { status: resp.status, body };
}

describe("Setup without the 2026/2027 catalog seed", () => {
  it("creates the Super Admin and leaves catalog, calendar, and taxonomies empty", async () => {
    const resp = await SELF.fetch("https://spensadahub.example/api/setup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "SPENSADA Main Admin",
        email: "admin@smp1dawekudus.sch.id",
        password: "PasswordAdmin2026!",
        seedInitialData: false,
      }),
    });
    expect(resp.status).toBe(201);
    const cookie = extractSessionCookie(resp);
    expect(cookie).toContain("spensada_session=");

    const status = await apiJson<{
      initialized: boolean;
      brand: { headingFont: string; bodyFont: string; captionFont: string };
    }>("/api/auth/status");
    expect(status.body.data?.initialized).toBe(true);
    expect(status.body.data?.brand.headingFont).toContain("IBM Plex Sans");
    expect(status.body.data?.brand.bodyFont).toContain("IBM Plex Sans");
    expect(status.body.data?.brand.captionFont).toContain("IBM Plex Sans");

    const home = await apiJson<{
      categories: unknown[];
      themes: unknown[];
      featuredTemplates: unknown[];
      upcomingEvents: unknown[];
    }>("/api/templates/home", { cookie });
    expect(home.status).toBe(200);
    expect(home.body.data?.categories).toEqual([]);
    expect(home.body.data?.themes).toEqual([]);
    expect(home.body.data?.featuredTemplates).toEqual([]);
    expect(home.body.data?.upcomingEvents).toEqual([]);

    const taxonomies = await apiJson<{
      academicYears: unknown[];
      categories: unknown[];
      formats: unknown[];
      themes: unknown[];
    }>("/api/taxonomies", { cookie });
    expect(taxonomies.status).toBe(200);
    expect(taxonomies.body.data?.academicYears).toEqual([]);
    expect(taxonomies.body.data?.categories).toEqual([]);
    expect(taxonomies.body.data?.formats).toEqual([]);
    expect(taxonomies.body.data?.themes).toEqual([]);
  });
});
