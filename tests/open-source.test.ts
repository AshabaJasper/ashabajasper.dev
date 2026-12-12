import { expect, it } from "vitest";
import { runCommand } from "@/components/portfolio/terminal-commands";
import { demos } from "@/data/open-source";
import { work } from "@/data/work";

it("exposes independent demo links without counting them as client work", () => {
  const links = runCommand("demos", { posts: [], blogHref: "/" }).lines.flat().map((part) => part.href);
  expect(new Set(demos.map((item) => item.slug)).size).toBe(4);
  for (const item of demos) {
    expect(links).toContain(item.demo);
    expect(links).toContain(item.source);
    expect(work.some((w) => w.slug === item.slug)).toBe(false);
  }
});
