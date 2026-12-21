import { createFileRoute } from "@tanstack/react-router";
import { PrototypePolicy } from "@/components/common/prototype-policy";
const title = "Privacy Policy | CraftViraasat";
const description =
  "Read how CraftViraasat’s demonstration handles photos, local shopping and newsletter previews.";
export const Route = createFileRoute("/privacy")({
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
  component: () => <PrototypePolicy kind="privacy" />,
});
