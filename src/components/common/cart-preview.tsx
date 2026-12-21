import { Link, useHydrated } from "@tanstack/react-router";
import { ShoppingBag } from "lucide-react";
import { Overlay } from "./overlay";
import { Button } from "@/components/ui/button";
import { useCommerce } from "@/hooks/use-commerce";
import { products, money, cartTotal } from "@/data/marketplace";
export function CartControl() {
  const hydrated = useHydrated();
  const c = useCommerce();
  const count = c.lines.reduce((sum, l) => sum + l.quantity, 0);
  return (
    <Button
      variant="ghost"
      disabled={!hydrated}
      aria-label={`Open cart, ${count} items`}
      onClick={() => {
        c.setReview(false);
        c.setCartOpen(true);
      }}
      className="px-2"
    >
      <ShoppingBag aria-hidden="true" className="size-4" />
      <span>{count}</span>
    </Button>
  );
}
export function CartPreview() {
  const c = useCommerce();
  return (
    <>
      <p role="status" className="sr-only">
        {c.notice}
      </p>
      <Overlay
        open={c.cartOpen}
        onOpenChange={c.setCartOpen}
        title={c.review ? "Prototype purchase review" : "Your collection cart"}
        description="In-session demonstration only. Nothing is reserved, ordered or charged. Refreshing clears this cart."
      >
        {c.lines.length === 0 ? (
          <div className="py-10">
            <p>Your cart is waiting for a craft.</p>
            <Button asChild className="mt-5">
              <Link to="/marketplace" onClick={() => c.setCartOpen(false)}>
                Explore the collection
              </Link>
            </Button>
          </div>
        ) : (
          <>
            <ul className="my-8 divide-y divide-border">
              {c.lines.map((line) => {
                const p = products.find((p) => p.id === line.productId);
                if (!p) return null;
                return (
                  <li key={p.id} className="py-5">
                    <Link
                      to="/product/$slug"
                      params={{ slug: p.slug }}
                      onClick={() => c.setCartOpen(false)}
                      className="font-serif text-xl"
                    >
                      {p.name}
                    </Link>
                    <p className="type-caption mt-2 text-gold">{money(p.price)} · Sample price</p>
                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      <Button
                        variant="outline"
                        aria-label={`Decrease ${p.name}`}
                        onClick={() => c.quantity(p.id, line.quantity - 1)}
                      >
                        −
                      </Button>
                      <span aria-label={`Quantity of ${p.name}`}>{line.quantity}</span>
                      <Button
                        variant="outline"
                        aria-label={`Increase ${p.name}`}
                        onClick={() => c.quantity(p.id, line.quantity + 1)}
                      >
                        +
                      </Button>
                      <Button variant="ghost" onClick={() => c.quantity(p.id, 0)}>
                        Remove<span className="sr-only"> {p.name}</span>
                      </Button>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="flex justify-between border-t border-border pt-5">
              <span>Sample subtotal</span>
              <span>{money(cartTotal(c.lines))}</span>
            </div>
            {c.review ? (
              <div className="mt-6 rounded-lg border border-gold/40 p-5">
                <h3 className="type-subheading">A preview, not a purchase.</h3>
                <p className="type-caption mt-3 text-muted-foreground">
                  Delivery, tax and payment are not available in this demonstration. No order will
                  be submitted and no personal details are collected.
                </p>
                <Button className="mt-5" onClick={() => c.setCartOpen(false)}>
                  Continue Exploring
                </Button>
              </div>
            ) : (
              <Button className="mt-6 w-full" onClick={() => c.setReview(true)}>
                Review Prototype Purchase
              </Button>
            )}
          </>
        )}
      </Overlay>
    </>
  );
}
