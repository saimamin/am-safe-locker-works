"use client";

import { useState } from "react";
import { Check, ShoppingBag } from "lucide-react";
import { useCart, type CartProductSnapshot } from "./cart-provider";

export function AddToCartButton({
  product,
  variant = "card",
  openDrawerOnAdd = false,
  className = "",
}: {
  product: CartProductSnapshot;
  variant?: "card" | "detail";
  openDrawerOnAdd?: boolean;
  className?: string;
}) {
  const { addItem, setIsOpen } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, 1);
    setJustAdded(true);
    if (openDrawerOnAdd) setIsOpen(true);
    window.setTimeout(() => setJustAdded(false), 1600);
  };

  if (variant === "detail") {
    return (
      <button
        type="button"
        onClick={handleClick}
        className={`btn-primary ${className}`}
      >
        {justAdded ? (
          <>
            <Check className="h-4 w-4" aria-hidden="true" />
            Added to Cart
          </>
        ) : (
          <>
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            Add to Cart
          </>
        )}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`inline-flex items-center justify-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11px] font-bold transition-colors ${
        justAdded
          ? "border-brass-500 bg-brass-400 text-navy-950"
          : "border-steel-300 bg-steel-100 text-navy-950 hover:border-navy-950 hover:bg-navy-950 hover:text-steel-50 dark:border-navy-700 dark:bg-navy-950 dark:text-steel-100 dark:hover:border-brass-400 dark:hover:bg-brass-400 dark:hover:text-navy-950"
      } ${className}`}
    >
      {justAdded ? (
        <>
          <Check className="h-3 w-3" aria-hidden="true" />
          Added
        </>
      ) : (
        <>
          <ShoppingBag className="h-3 w-3 text-brass-700 dark:text-brass-400" aria-hidden="true" />
          Add to Cart
        </>
      )}
    </button>
  );
}
