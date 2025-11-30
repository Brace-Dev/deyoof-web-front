import CartBar from "@/components/cart/cart-bar";
import { CartProvider } from "@/components/cart/cart-context";

export default function HotelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <CartProvider>
      <div className="pb-28">{children}</div>
      <CartBar />
    </CartProvider>
  );
}

