import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { CinematicVideo } from "@/components/motion/cinematic-video";

const image = { src: "/poster.webp", alt: "Weaving", width: 1088, height: 1360 };

afterEach(() => { cleanup(); vi.restoreAllMocks(); });

describe("Opening video", () => {
  it("keeps the photo until a reduced-motion visitor explicitly plays", () => {
    vi.spyOn(window, "matchMedia").mockReturnValue({ matches: true, addEventListener: vi.fn(), removeEventListener: vi.fn() } as unknown as MediaQueryList);
    const { container } = render(<CinematicVideo image={image} src="/weaving.mp4" />);
    expect(container.querySelector("video")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Play video" }));
    expect(container.querySelector("video")).not.toBeNull();
  });

  it("mutes and loops footage and exposes a working pause control", () => {
    const pause = vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
    const { container } = render(<CinematicVideo image={image} src="/weaving.mp4" />);
    const video = container.querySelector("video");
    expect(video?.muted).toBe(true);
    expect(video?.loop).toBe(true);
    expect(video?.autoplay).toBe(true);
    if (!video) throw new Error("Video missing");
    fireEvent.playing(video);
    fireEvent.click(screen.getByRole("button", { name: "Pause video" }));
    expect(pause).toHaveBeenCalledOnce();
  });
});