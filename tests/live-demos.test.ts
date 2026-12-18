import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { runCommand } from "@/components/portfolio/terminal-commands";
import { demoGallery, demoGroups, demos } from "@/data/demos";
import { work } from "@/data/work";

describe("live demos", () => {
  it("gives every demo its own public URL and work page anchor", () => {
    expect(demos).toHaveLength(15);
    const anchors = new Set(work.map((project) => project.slug));
    const links = new Set([demoGallery]);
    for (const demo of demos) {
      expect(anchors.has(demo.slug)).toBe(false);
      expect(links.has(demo.url)).toBe(false);
      expect(new URL(demo.url).protocol).toBe("https:");
      anchors.add(demo.slug);
      links.add(demo.url);
    }
  });

  it("ships a local preview for the first demo in each category", () => {
    for (const group of demoGroups) {
      expect(existsSync(`public/demos/${group.items[0].slug}.webp`)).toBe(true);
    }
  });

  it("opens the same collection from the terminal", () => {
    const result = runCommand("open demos", { posts: [], blogHref: "https://blog.example/" });
    expect(result.effect).toEqual({ type: "navigate", href: "/work#demos" });
  });
});
