import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ControlCenter } from "../src/pages/ControlCenter";

describe("ControlCenter", () => {
  it("renders control center heading", () => {
    render(<ControlCenter />);
    expect(screen.getByText("مرکز کنترل")).toBeTruthy();
  });
});