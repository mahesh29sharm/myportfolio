import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { SequentialGallery } from "@/apps/ur-studio/components/SequentialGallery";
import { StudioNav } from "@/apps/ur-studio/components/StudioNav";
import { StoryCarousel } from "@/apps/ur-studio/components/StoryCarousel";

describe("UR Studio interactions", () => {
  it("moves through the sequential artwork gallery", async () => {
    const user = userEvent.setup();
    render(<SequentialGallery />);

    expect(screen.getByRole("heading", { name: "Ramayana" })).toBeTruthy();
    await user.click(screen.getByRole("button", { name: "Next artwork" }));
    expect(screen.getByRole("heading", { name: "Kinchulka" })).toBeTruthy();
  });

  it("opens the responsive studio navigation", async () => {
    const user = userEvent.setup();
    render(<StudioNav />);

    const menu = screen.getByRole("button", { name: "Menu" });
    await user.click(menu);
    expect(menu.getAttribute("aria-expanded")).toBe("true");
  });

  it("moves through JPEG visual-story panels without a scroll rail", async () => {
    const user = userEvent.setup();
    render(<StoryCarousel />);

    expect(screen.getByRole("img", { name: /Arcane, panel 1 of 10/i })).toBeTruthy();
    await user.click(screen.getByRole("button", { name: "Next story panel" }));
    expect(screen.getByRole("img", { name: /Arcane, panel 2 of 10/i })).toBeTruthy();
  });
});
