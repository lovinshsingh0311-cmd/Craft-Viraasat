import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { CommerceProvider, useCommerce } from "@/hooks/use-commerce";
import { products, cartTotal } from "@/data/marketplace";
const product = products[0]!;
function Controls() {
  const c = useCommerce();
  return (
    <>
      <button onClick={() => c.add(product)}>Add</button>
      <button onClick={() => c.add(product, true)}>Buy</button>
      <button onClick={() => c.quantity(product.id, 0)}>Remove</button>
      <button onClick={() => c.toggleWish(product)}>Save</button>
      <output>
        {JSON.stringify({
          lines: c.lines,
          total: cartTotal(c.lines),
          open: c.cartOpen,
          review: c.review,
          saved: c.wishlist,
        })}
      </output>
    </>
  );
}
afterEach(cleanup);
describe("In-session commerce", () => {
  it("adds repeatedly, opens preview, and removes the piece", () => {
    render(
      <CommerceProvider>
        <Controls />
      </CommerceProvider>,
    );
    fireEvent.click(screen.getByText("Add"));
    fireEvent.click(screen.getByText("Add"));
    expect(screen.getByRole("status")).toHaveTextContent('"quantity":2');
    expect(screen.getByRole("status")).toHaveTextContent('"total":37000');
    expect(screen.getByRole("status")).toHaveTextContent('"open":true');
    fireEvent.click(screen.getByText("Remove"));
    expect(screen.getByRole("status")).toHaveTextContent('"lines":[]');
  });
  it("opens purchase review rather than submitting an order", () => {
    render(
      <CommerceProvider>
        <Controls />
      </CommerceProvider>,
    );
    fireEvent.click(screen.getByText("Buy"));
    expect(screen.getByRole("status")).toHaveTextContent('"review":true');
    expect(screen.getByRole("status")).toHaveTextContent('"quantity":1');
  });
  it("toggles wishlist and starts a new session empty", () => {
    const view = render(
      <CommerceProvider>
        <Controls />
      </CommerceProvider>,
    );
    fireEvent.click(screen.getByText("Save"));
    expect(screen.getByRole("status")).toHaveTextContent('"saved":["banarasi-silk-1"]');
    fireEvent.click(screen.getByText("Save"));
    expect(screen.getByRole("status")).toHaveTextContent('"saved":[]');
    fireEvent.click(screen.getByText("Add"));
    view.unmount();
    render(
      <CommerceProvider>
        <Controls />
      </CommerceProvider>,
    );
    expect(screen.getByRole("status")).toHaveTextContent('"lines":[]');
  });
});
