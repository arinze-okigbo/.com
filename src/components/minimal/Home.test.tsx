import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import Home from "./Home";

describe("minimalist home", () => {
  afterEach(cleanup);
  it("states current roles and keeps Queralt previous only", () => {
    render(<Home />);
    expect(
      screen.getByRole("heading", { name: "I build systems people have to trust." }),
    ).toBeInTheDocument();
    // The centered headline is the page's single h1; the name sits above it.
    expect(
      screen.getByRole("heading", { level: 1, name: "AI, cybersecurity, entrepreneurship." }),
    ).toBeInTheDocument();
    expect(screen.getByText("Arinze Okigbo")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Portrait of Arinze Okigbo" })).toBeInTheDocument();
    const nycLiveLinks = screen.getAllByRole("link", { name: /Open nyc-live/i });
    expect(nycLiveLinks.length).toBeGreaterThanOrEqual(2);
    nycLiveLinks.forEach((link) =>
      expect(link).toHaveAttribute("href", "https://nyclive.arinzeokigbo.com"),
    );
    expect(screen.getAllByText("Co-founder and CEO").length).toBeGreaterThan(0);
    expect(screen.getByText("Previous role")).toBeInTheDocument();
    const dashboardLinks = screen.getAllByRole("link", { name: /Live dashboard/i });
    expect(dashboardLinks.length).toBeGreaterThanOrEqual(1);
    expect(dashboardLinks.some((link) => link.getAttribute("href") === "https://nyclive.arinzeokigbo.com")).toBe(true);
  });

  it("links the verified social profiles, with X in place of the retired one", () => {
    render(<Home />);
    expect(screen.getByRole("link", { name: "X" })).toHaveAttribute(
      "href",
      "https://x.com/ArinzeOkigbo",
    );
    for (const name of ["LinkedIn", "GitHub", "Substack"])
      expect(screen.getByRole("link", { name })).toBeInTheDocument();
    expect(document.body.innerHTML).not.toMatch(new RegExp(["insta", "gram"].join(""), "i"));
  });

  it("introduces the person: place, route, and a first-person line", () => {
    render(<Home />);
    expect(screen.getAllByText("New York City").length).toBeGreaterThan(0);
    expect(screen.getByText(/I build systems people have to trust, and I would rather/)).toBeInTheDocument();
  });

  it("locks Pay until all four commit, then pays once", () => {
    render(<Home />);
    const pay = screen.getByRole("button", { name: /Pay stays locked/i });
    expect(pay).toBeDisabled();
    for (const name of ["Arinze", "Dayo", "Will", "Guest"]) {
      fireEvent.click(screen.getByRole("button", { name: new RegExp("^" + name + " ") }));
    }
    fireEvent.click(screen.getByRole("button", { name: "Pay $240" }));
    expect(screen.getByRole("button", { name: /Paid once, \$240/i })).toBeDisabled();
  });

  it("only hides reveal sections after JS initializes, then reveals on intersect", () => {
    let onIntersect: IntersectionObserverCallback | undefined;
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        constructor(cb: IntersectionObserverCallback) {
          onIntersect = cb;
        }
        observe() {}
        disconnect() {}
        unobserve() {}
      },
    );
    try {
      const { container } = render(<Home />);
      const root = container.querySelector(".min");
      const sections = container.querySelectorAll(".min-reveal");
      expect(sections.length).toBeGreaterThan(0);
      // JS initialized: hidden pre-reveal state is now allowed (CSS scopes
      // it under .min-js, so server-rendered/no-JS markup stays visible).
      expect(root).toHaveClass("min-js");
      sections.forEach((el) => expect(el).not.toHaveClass("is-in"));
      act(() => {
        onIntersect?.(
          [...sections].map(
            (target) => ({ isIntersecting: true, target }) as IntersectionObserverEntry,
          ),
          {} as IntersectionObserver,
        );
      });
      sections.forEach((el) => expect(el).toHaveClass("is-in"));
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
