"use client";

import Image from "next/image";
import { useCart } from "@/providers/cart-provider";
import { Button } from "@/components/ui/button";
import { SheetHeader, SheetTitle, SheetFooter } from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { Trash2, ShoppingBag } from "lucide-react";
import { getImageUrl } from "@/lib/data";

export function ShoppingCart() {
  const { cartItems, removeFromCart, updateQuantity, totalPrice, cartCount, clearCart } =
    useCart();

  return (
    <>
      <SheetHeader>
        <SheetTitle>Shopping Cart ({cartCount})</SheetTitle>
      </SheetHeader>
      {cartItems.length > 0 ? (
        <div className="flex h-full flex-col justify-between">
          <ScrollArea className="flex-1 pr-4">
            <div className="flex flex-col gap-6 py-4">
              {cartItems.map((item) => (
                <div key={item.id} className="flex items-start gap-4">
                  <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-md border">
                    <Image
                      src={getImageUrl(item.imageId)}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium">{item.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      ${item.price.toFixed(2)}
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <Input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) =>
                          updateQuantity(item.id, parseInt(e.target.value))
                        }
                        className="h-8 w-16"
                        aria-label={`Quantity for ${item.name}`}
                      />
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeFromCart(item.id)}
                        aria-label={`Remove ${item.name} from cart`}
                      >
                        <Trash2 className="h-4 w-4 text-muted-foreground" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
          <SheetFooter className="mt-auto flex-col space-y-4 border-t pt-4">
            <div className="flex justify-between font-semibold">
              <span>Total</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
              Checkout
            </Button>
             <Button variant="outline" className="w-full" onClick={clearCart}>
                Clear Cart
            </Button>
          </SheetFooter>
        </div>
      ) : (
        <div className="flex h-full flex-col items-center justify-center gap-4">
          <ShoppingBag className="h-24 w-24 text-muted-foreground" />
          <p className="text-center text-muted-foreground">
            Your cart is empty.
          </p>
        </div>
      )}
    </>
  );
}
