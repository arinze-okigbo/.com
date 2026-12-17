import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import Home from "./Home";

describe("minimalist home", () => {
  afterEach(cleanup);
  it("states current roles and keeps Queralt previous only", () => {
    render(<Home />);
    expect(screen.getByRole("heading", { name: /ARINZE/i })).toBeInTheDocument();
    expect(screen.getAllByText("Co-founder and CEO").length).toBeGreaterThan(0);
    expect(screen.getByText("Previous role")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Live dashboard/i })).toHaveAttribute(
      "href",
      "https://live.arinzeokigbo.com",
    );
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
});
