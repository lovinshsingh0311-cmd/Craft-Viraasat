import { fireEvent, render, screen, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { NewsletterSignup } from "@/components/common/newsletter-signup";
import { activeNavigationLabel } from "@/lib/navigation-active";

afterEach(cleanup);
describe("newsletter demonstration", () => {
  it("rejects invalid addresses", () => {
    render(<NewsletterSignup />);
    fireEvent.change(screen.getByLabelText("Email address"), { target: { value: "not-an-email" } });
    fireEvent.click(screen.getByRole("button", { name: "Subscribe" }));
    expect(screen.getByRole("alert")).toHaveTextContent("Enter a valid email address");
    expect(screen.getByLabelText("Email address")).toHaveAttribute("aria-invalid", "true");
  });
  it("makes no subscription claim for valid addresses", () => {
    render(<NewsletterSignup />);
    fireEvent.change(screen.getByLabelText("Email address"), { target: { value: "visitor@example.com" } });
    fireEvent.click(screen.getByRole("button", { name: "Subscribe" }));
    expect(screen.getByRole("status")).toHaveTextContent("Your email was not saved or subscribed");
    fireEvent.change(screen.getByLabelText("Email address"), { target: { value: "new@example.com" } });
    expect(screen.getByRole("status")).toBeEmptyDOMElement();
  });
});
describe("shared navigation", () => {
  it("highlights the parent journey on detail pages", () => {
    expect(activeNavigationLabel("/product/banarasi-silk-1", "")).toBe("Marketplace");
    expect(activeNavigationLabel("/artisans/studio-banarasi-silk", "")).toBe("Artisans");
    expect(activeNavigationLabel("/passports/ODOP-VAR-2026-88421", "")).toBe("Authenticity");
    expect(activeNavigationLabel("/collections/banarasi-silk", "")).toBe("Explore");
  });
  it("distinguishes home anchors and about", () => {
    expect(activeNavigationLabel("/", "crafts")).toBe("Explore");
    expect(activeNavigationLabel("/", "authenticity")).toBe("Authenticity");
    expect(activeNavigationLabel("/about", "mission")).toBe("About");
    expect(activeNavigationLabel("/", "")).toBe("");
  });
});
