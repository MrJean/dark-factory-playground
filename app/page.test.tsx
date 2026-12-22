import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import Home from "./page";

afterEach(cleanup);

const css = readFileSync(
  resolve(process.cwd(), "app/page.module.css"),
  "utf8",
);

function rule(selector: string): string {
  const match = css.match(new RegExp(`\\${selector}\\s*\\{([^}]*)\\}`));
  if (!match) throw new Error(`No CSS rule for ${selector}`);
  return match[1];
}

describe("Home", () => {
  it("renders a single h1 with the intro text", () => {
    render(<Home />);
    const headings = screen.getAllByRole("heading", { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0].textContent?.replace(/\s+/g, " ").trim()).toBe(
      "Hi, I'm Jan. An AI enabled frontend engineer now running my own dark factory.",
    );
  });

  it("puts the heading inside main and the link inside the footer", () => {
    render(<Home />);
    const main = screen.getByRole("main");
    expect(main.contains(screen.getByRole("heading", { level: 1 }))).toBe(true);

    const footer = screen.getByRole("contentinfo");
    const link = screen.getByRole("link", { name: "GitHub" });
    expect(footer.contains(link)).toBe(true);
    expect(link.getAttribute("href")).toBe("https://github.com/MrJean");
  });

  it("no longer shows the starter template content", () => {
    render(<Home />);
    expect(screen.queryByText(/To get started, edit the/)).toBeNull();
    expect(screen.queryByRole("img")).toBeNull();
  });

  it("styles the page with a 45deg red-to-blue gradient", () => {
    expect(rule(".page")).toMatch(
      /background-image:\s*linear-gradient\(45deg,\s*#b91c1c,\s*#1d4ed8\)/,
    );
  });

  it("centers a white heading in a full-height main", () => {
    const main = rule(".main");
    expect(main).toMatch(/display:\s*flex/);
    expect(main).toMatch(/align-items:\s*center/);
    expect(main).toMatch(/justify-content:\s*center/);
    expect(main).toMatch(/min-height:\s*100dvh/);

    const heading = rule(".heading");
    expect(heading).toMatch(/color:\s*#fff/);
    expect(heading).toMatch(/text-align:\s*center/);
  });
});
