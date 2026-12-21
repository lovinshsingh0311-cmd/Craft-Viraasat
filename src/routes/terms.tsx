import { createFileRoute } from "@tanstack/react-router";
import { PrototypePolicy } from "@/components/common/prototype-policy";
const title = "Terms and Conditions | CraftViraasat";
const description =
  "Understand the demonstration-only boundaries of CraftViraasat shopping and verification.";
export const Route = createFileRoute("/terms")({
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
  component: () => <PrototypePolicy kind="terms" />,
});
