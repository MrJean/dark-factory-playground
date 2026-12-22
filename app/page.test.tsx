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

  it("shows a Projects section with the Dark Factory entry", () => {
    render(<Home />);
    const main = screen.getByRole("main");
    const projects = screen.getByRole("region", { name: "Projects" });
    expect(main.contains(projects)).toBe(true);
    expect(
      screen.getByRole("heading", { level: 2, name: "Projects" }),
    ).toBeTruthy();

    const title = screen.getByRole("heading", {
      level: 3,
      name: "Dark Factory",
    });
    expect(projects.contains(title)).toBe(true);

    const description = screen.getByText(/A live, animated view/);
    expect(description.textContent?.replace(/\s+/g, " ").trim()).toBe(
      "A live, animated view of my autonomous software factory, where AI agents triage, build, review, test and deploy tickets on GitHub.",
    );
    expect(projects.contains(description)).toBe(true);
  });

  it("links to the Dark Factory viewer in the same tab", () => {
    render(<Home />);
    const link = screen.getByRole("link", { name: "View the factory" });
    expect(link.getAttribute("href")).toBe(
      "https://mrjean.github.io/dark-factory-view/",
    );
    expect(link.hasAttribute("target")).toBe(false);
    expect(
      screen.getByRole("region", { name: "Projects" }).contains(link),
    ).toBe(true);
  });

  it("stacks the heading and projects vertically in main", () => {
    expect(rule(".main")).toMatch(/flex-direction:\s*column/);
  });
});
