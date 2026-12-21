import { Link } from "@tanstack/react-router";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/common/section-heading";
import { site } from "@/data/site";
export function PrototypePolicy({ kind }: { kind: "privacy" | "terms" }) {
  const privacy = kind === "privacy";
  const items = privacy
    ? [
        [
          "Photographs and verification",
          "The demonstration displays your selected photo in this browser session. It is not uploaded by the verifier or retained as a verification record. The passport link opens a predefined public sample, not your photograph.",
        ],
        [
          "Shopping and newsletter",
          "Cart and saved favourites exist only during this session and clear on refresh. Newsletter validation happens locally; your email is not saved, sent or subscribed. Your theme choice is stored in your browser.",
        ],
        [
          "External resources",
          "Images, video and fonts are requested from external hosts. Review the hosting and resource providers’ own privacy notices before a production launch. This notice describes the prototype’s features; it is not a complete production privacy policy.",
        ],
      ]
    : [
        [
          "An exhibition prototype",
          "CraftViraasat is a hackathon demonstration, not a live shop or certification service. Sample products, prices, fictional studios and generated illustrations are not offers of real inventory or representations of real makers.",
        ],
        [
          "No purchases or authentication",
          "Cart, purchase review, AR information and newsletter interactions are previews only. No orders, payments, mailing-list enrolment, genuine AI authentication or verified GI certification are performed.",
        ],
        [
          "Before a public commercial launch",
          "A real operator must supply reviewed legal terms, privacy practices, fulfilment rules and any necessary rights or permissions for authentic content. These prototype notices are not a substitute for those documents.",
        ],
      ];
  return (
    <Section className="market-page">
      <SectionHeading
        as="h1"
        eyebrow="Prototype notice"
        title={privacy ? "Privacy Policy" : "Terms and Conditions"}
        description="Clear boundaries for the CraftViraasat demonstration. These notices are not production legal documents."
      />
      <div className="mt-12 max-w-3xl space-y-10">
        {items.map(([title, body]) => (
          <section key={title} className="border-t border-border pt-6">
            <h2 className="type-subheading">{title}</h2>
            <p className="type-body mt-4 text-muted-foreground">{body}</p>
          </section>
        ))}
        <p className="type-body">
          Questions?{" "}
          <a href={`mailto:${site.email}`} className="break-all text-gold underline">
            {site.email}
          </a>
        </p>
        <Link to="/about" className="type-label inline-flex min-h-11 items-center text-gold">
          About CraftViraasat →
        </Link>
      </div>
    </Section>
  );
}
