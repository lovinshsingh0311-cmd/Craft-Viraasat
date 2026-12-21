<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project structure (CraftViraasat)

- **Design tokens live only in `src/styles.css`** (colours, fonts, shadows, spacing, type scale as `type-*` utilities, `container-page`, `section-y`). Components use these tokens, never raw colour utilities or inline hex — keeps both themes and the brand consistent.
- **Motion values live only in `src/animations/`** (`tokens.ts` for easing/duration/stagger, `variants.ts` for variants). Components import from `@/animations`; no ad-hoc easings or durations — keeps timing uniform.
- **Animate through `src/components/motion/`** (FadeIn, StaggerContainer/StaggerItem, TextReveal, HoverCard, RevealSection, ParallaxImage). Extend these before writing one-off `motion.*` markup — avoids duplicated animation code.
- **Folders:** `components/ui` (shadcn primitives, restyled), `components/common` (shared brand pieces: ImageFrame, ProductCard, SectionHeading, Overlay, Loading/EmptyState), `components/layout` (header, footer, Section, SiteLayout), `components/sections` (page sections composed in route files), `data` (typed content and navigation), `hooks`, `animations`. Pages are route files in `src/routes`. File names are kebab-case.
- **Every image goes through `ImageFrame`** (or `ParallaxImage`), with the media files themselves stored in `src/assets/images` and `src/assets/videos` (owner wants media included in code downloads, not CDN pointers) and described in `src/data` — one place for ratios, lazy loading and placeholders.
- **Modals, menus and full-screen layers build on `components/common/overlay.tsx`** — one implementation of focus trapping, scroll lock and open/close motion.
- **Navigation is data** in `src/data/navigation.ts` using `linkOptions`; add an entry only once its route exists.
- **Theme:** dark is the default; the `dark` class on `<html>` is set before paint by `themeInitScript` and changed only through `useTheme`.
- **Reduced motion** is handled globally by `MotionConfig reducedMotion="user"` in `__root.tsx`; scroll-linked effects must also check `useReducedMotion`.
- **Authenticity prototype:** Keep the deterministic simulator and validation in `src/lib/authenticity-demo.ts`, structured illustrative records in `src/data/passport.ts`, reusable passport pieces in `components/common/passport`, and verifier views in `components/sections/authenticity`; this isolates future real verification from demonstration presentation and never persists visitor photos.

- **Commerce prototype:** Centralize products and fictional studios in `src/data/marketplace.ts`; shared React context in `src/hooks/use-commerce.tsx` owns in-session cart/wishlist without persistence or payment, so all shopping views stay consistent and honest.
