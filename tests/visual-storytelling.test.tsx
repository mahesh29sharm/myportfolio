import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { VisualStoryCarousel } from "@/components/VisualStoryCarousel";

describe("Visual storytelling project carousel", () => {
  it("opens with Ramayan and moves through its sequence", async () => {
    const user = userEvent.setup();
    render(<VisualStoryCarousel />);

    expect(screen.getByRole("img", { name: /The Multiverse of Shree Ram, panel 1 of 8/i })).toBeTruthy();
    await user.click(screen.getByRole("button", { name: "Next story panel" }));
    expect(screen.getByRole("img", { name: /The Multiverse of Shree Ram, panel 2 of 8/i })).toBeTruthy();
  });

  it("switches to the existing visual essays", async () => {
    const user = userEvent.setup();
    render(<VisualStoryCarousel />);

    await user.click(screen.getByRole("tab", { name: /Arcane/i }));
    expect(screen.getByRole("img", { name: /Arcane, panel 1 of 10/i })).toBeTruthy();
  });
});
