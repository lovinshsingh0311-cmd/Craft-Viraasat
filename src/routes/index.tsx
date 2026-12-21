import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

import { CraftsIndex } from "@/components/sections/crafts-index";
import { HeritageStatement } from "@/components/sections/heritage-statement";
import { CinematicHero } from "@/components/sections/cinematic-hero";
import { AuthenticitySection } from "@/components/sections/authenticity-section";
import { site } from "@/data/site";

const title = `${site.name} — Handmade heritage crafts of Uttar Pradesh`;
const description =
  "Discover Uttar Pradesh’s handmade crafts and explore CraftViraasat’s simulated authenticity verifier and illustrative Digital Craft Passport.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  validateSearch: z.object({ category: z.string().optional() }),
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <CinematicHero />
      <CraftsIndex />
      <AuthenticitySection />
      <HeritageStatement />
    </>
  );
}
