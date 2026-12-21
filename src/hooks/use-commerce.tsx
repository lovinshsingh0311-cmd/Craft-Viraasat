import { createContext, useContext, useState, type ReactNode } from "react";
import { changeCart, type CartLine, type Product } from "@/data/marketplace";
interface Commerce {
  lines: CartLine[];
  wishlist: string[];
  cartOpen: boolean;
  review: boolean;
  notice: string;
  setCartOpen: (open: boolean) => void;
  setReview: (value: boolean) => void;
  add: (product: Product, buy?: boolean) => void;
  quantity: (id: string, n: number) => void;
  toggleWish: (product: Product) => void;
}
const Context = createContext<Commerce | null>(null);
export function CommerceProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [review, setReview] = useState(false);
  const [notice, setNotice] = useState("");
  const add = (p: Product, buy = false) => {
    setLines((previous) =>
      changeCart(previous, p.id, (previous.find((l) => l.productId === p.id)?.quantity ?? 0) + 1),
    );
    setNotice(`${p.name} added to your demonstration cart.`);
    setReview(buy);
    setCartOpen(true);
  };
  const quantity = (id: string, n: number) => setLines((previous) => changeCart(previous, id, n));
  const toggleWish = (p: Product) => {
    setWishlist((previous) =>
      previous.includes(p.id) ? previous.filter((id) => id !== p.id) : [...previous, p.id],
    );
    setNotice(`Collection updated for ${p.name}.`);
  };
  return (
    <Context.Provider
      value={{
        lines,
        wishlist,
        cartOpen,
        review,
        notice,
        setCartOpen,
        setReview,
        add,
        quantity,
        toggleWish,
      }}
    >
      {children}
    </Context.Provider>
  );
}
export function useCommerce() {
  const value = useContext(Context);
  if (!value) throw new Error("Commerce provider is required");
  return value;
}
