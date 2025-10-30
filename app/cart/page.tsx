// app/cart/page.tsx

"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { Gilda_Display, Libre_Franklin } from "next/font/google";

const gilda = Gilda_Display({ subsets: ["latin"], weight: "400" });
const libre = Libre_Franklin({ subsets: ["latin"], weight: ["400"] });

export default function CartPage() {
  const { cart, removeFromCart, clearCart } = useCart();
  const { user } = useAuth();
  const router = useRouter();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutError, setCheckoutError] = useState("");

  const total = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const handleCheckout = async () => {
    if (!user) {
      // Redirect to login if not authenticated
      router.push('/login?redirect=/cart');
      return;
    }

    setIsCheckingOut(true);
    setCheckoutError("");

    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          cartItems: cart,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Checkout failed');
      }

      // Clear cart on success
      clearCart();

      // Redirect to orders page
      router.push(`/orders/${data.orderId}`);
    } catch (error: any) {
      console.error('Checkout error:', error);
      setCheckoutError(error.message || 'Failed to process checkout. Please try again.');
      setIsCheckingOut(false);
    }
  };

  return (
    <main className="bg-[#F8F6F2] text-[#181818] min-h-screen">
      {/* Header */}
      <section className="bg-[#2F3A2E] text-white relative">
        <div className="absolute top-6 left-6">
          <Link
            href="/shop"
            className={`${libre.className} text-white/80 hover:text-white text-sm flex items-center gap-2 transition`}
          >
            <span className="text-lg">←</span> Back to Shop
          </Link>
        </div>

        <div className="max-w-6xl mx-auto px-6 py-14 md:py-16 text-center">
          <h1 className={`${gilda.className} text-4xl md:text-6xl`}>Your Cart</h1>
          <p className={`${libre.className} mt-3 text-white/80`}>
            Review your selected templates before checkout.
          </p>
        </div>
      </section>

      {/* Cart Items */}
      <section className="max-w-6xl mx-auto px-6 md:px-10 py-16">
        {cart.length === 0 ? (
          <div className="text-center py-20">
            <p className={`${gilda.className} text-2xl md:text-3xl`}>
              There's nothing in your cart yet.
            </p>
            <Link
              href="/shop"
              className={`${libre.className} inline-block mt-6 bg-[#2F3A2E] text-white px-6 py-3 rounded-sm hover:bg-[#3b4a3b] transition`}
            >
              Browse Templates
            </Link>
          </div>
        ) : (
          <>
            {checkoutError && (
              <div className="mb-6 bg-red-50 border border-red-200 rounded-md p-4">
                <p className={`${libre.className} text-red-800 text-sm`}>{checkoutError}</p>
              </div>
            )}

            <div className="divide-y divide-[#DDD]">
              {cart.map(item => (
                <div key={item.slug} className="py-6 flex items-center gap-6">
                  <img
                    src={item.thumb}
                    alt={item.title}
                    className="w-24 h-24 object-cover rounded-sm shadow-sm"
                  />
                  <div className="flex-1">
                    <h3 className={`${gilda.className} text-2xl`}>
                      {item.title}
                    </h3>
                    <p className={`${libre.className} text-[#181818]/70`}>
                      ${item.price} × {item.quantity}
                    </p>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.slug)}
                    className={`${libre.className} text-sm text-[#2F3A2E]/80 hover:text-[#000]`}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            {/* Total & Actions */}
            <div className="mt-10 border-t border-[#DDD] pt-6 text-right">
              <p className={`${gilda.className} text-2xl`}>
                Total: ${total.toFixed(2)}
              </p>

              {!user && (
                <p className={`${libre.className} text-sm text-[#181818]/70 mt-2`}>
                  Please sign in to complete your purchase
                </p>
              )}

              <div className="mt-4 flex justify-end gap-3">
                <button
                  onClick={clearCart}
                  className={`${libre.className} bg-white border border-[#CCC] text-[#181818] px-5 py-2 rounded-sm hover:bg-[#f2f2f2] transition`}
                >
                  Clear Cart
                </button>
                <button
                  onClick={handleCheckout}
                  disabled={isCheckingOut}
                  className={`${libre.className} bg-[#2F3A2E] text-white px-6 py-3 rounded-sm hover:bg-[#3b4a3b] transition disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  {isCheckingOut ? 'Processing...' : user ? 'Checkout' : 'Sign In to Checkout'}
                </button>
              </div>
            </div>
          </>
        )}
      </section>
    </main>
  );
}