import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SharePassport } from "@/components/common/passport/share-passport";
import { demoPassport } from "@/data/passport";

function setNativeShare(value: Navigator["share"] | undefined) {
  Object.defineProperty(navigator, "share", { configurable: true, value });
}

afterEach(() => { cleanup(); vi.restoreAllMocks(); setNativeShare(undefined); });

describe("Share the public sample passport", () => {
  it("uses native sharing when supported", async () => {
    const share = vi.fn().mockResolvedValue(undefined);
    setNativeShare(share);
    render(<SharePassport passport={demoPassport} />);
    fireEvent.click(screen.getByRole("button", { name: "Share Passport" }));
    await screen.findByText("Demonstration passport shared.");
    expect(share).toHaveBeenCalledWith({ title: "Banarasi Silk — Demo Digital Craft Passport", text: "An illustrative CraftViraasat passport, not proof of authenticity.", url: new URL("/passports/ODOP-VAR-2026-88421", window.location.origin).href });
  });

  it("copies the real sample link when native sharing is unavailable", async () => {
    setNativeShare(undefined);
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.spyOn(navigator, "clipboard", "get").mockReturnValue({ writeText } as unknown as Clipboard);
    render(<SharePassport passport={demoPassport} />);
    fireEvent.click(screen.getByRole("button", { name: "Share Passport" }));
    await screen.findByText("Demonstration passport link copied.");
    expect(writeText).toHaveBeenCalledWith(new URL("/passports/ODOP-VAR-2026-88421", window.location.origin).href);
  });

  it("offers a selectable link when clipboard access fails", async () => {
    setNativeShare(undefined);
    vi.spyOn(navigator, "clipboard", "get").mockReturnValue({ writeText: vi.fn().mockRejectedValue(new Error("Denied")) } as unknown as Clipboard);
    render(<SharePassport passport={demoPassport} />);
    fireEvent.click(screen.getByRole("button", { name: "Share Passport" }));
    await screen.findByText("Copy the demonstration link below.");
    expect(screen.getByRole("textbox", { name: "Demonstration passport link" })).toHaveValue(new URL("/passports/ODOP-VAR-2026-88421", window.location.origin).href);
  });

  it("does not copy a link after the visitor cancels native sharing", async () => {
    setNativeShare(vi.fn().mockRejectedValue(new DOMException("Cancelled", "AbortError")));
    const writeText = vi.fn();
    vi.spyOn(navigator, "clipboard", "get").mockReturnValue({ writeText } as unknown as Clipboard);
    render(<SharePassport passport={demoPassport} />);
    fireEvent.click(screen.getByRole("button", { name: "Share Passport" }));
    await waitFor(() => expect(screen.getByRole("button", { name: "Share Passport" })).toBeEnabled());
    expect(writeText).not.toHaveBeenCalled();
  });
});

// jsdom does not expose these browser capabilities; getters keep each test isolated.
Object.defineProperty(navigator, "clipboard", { configurable: true, get: () => undefined });