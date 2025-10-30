"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Gilda_Display, Libre_Franklin } from "next/font/google";
import { useAuth } from "../context/AuthContext";
import { createClient } from "../../lib/supabase/client";

const gilda = Gilda_Display({ subsets: ["latin"], weight: "400" });
const libre = Libre_Franklin({ subsets: ["latin"], weight: ["400"] });

type Order = {
  id: string;
  total: number;
  status: string;
  created_at: string;
  order_items: {
    product_title: string;
    quantity: number;
    price: number;
  }[];
};

export default function OrdersPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login?redirect=/orders');
      return;
    }

    if (user) {
      fetchOrders();
    }
  }, [user, authLoading]);

  const fetchOrders = async () => {
    try {
      const { data, error } = await supabase
        .from('orders')
        .select(`
          id,
          total,
          status,
          created_at,
          order_items (
            product_title,
            quantity,
            price
          )
        `)
        .order('created_at', { ascending: false });

      if (error) throw error;

      setOrders(data || []);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  if (authLoading || loading) {
    return (
      <div className="bg-[#F8F6F2] min-h-screen flex items-center justify-center">
        <p className={`${libre.className} text-[#181818]/70`}>Loading...</p>
      </div>
    );
  }

  return (
    <main className="bg-[#F8F6F2] text-[#181818] min-h-screen">
      {/* Header */}
      <section className="bg-[#2F3A2E] text-white relative">
        <div className="absolute top-6 left-6">
          <Link
            href="/"
            className={`${libre.className} text-white/80 hover:text-white text-sm flex items-center gap-2 transition`}
          >
            <span className="text-lg">←</span> Back to Home
          </Link>
        </div>

        <div className="max-w-6xl mx-auto px-6 py-14 md:py-16 text-center">
          <h1 className={`${gilda.className} text-4xl md:text-6xl`}>My Orders</h1>
          <p className={`${libre.className} mt-3 text-white/80`}>
            View and download your purchased templates
          </p>
        </div>
      </section>

      {/* Orders List */}
      <section className="max-w-6xl mx-auto px-6 md:px-10 py-16">
        {orders.length === 0 ? (
          <div className="text-center py-20">
            <p className={`${gilda.className} text-2xl md:text-3xl`}>
              You haven't placed any orders yet.
            </p>
            <Link
              href="/shop"
              className={`${libre.className} inline-block mt-6 bg-[#2F3A2E] text-white px-6 py-3 rounded-sm hover:bg-[#3b4a3b] transition`}
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className={`${gilda.className} text-xl`}>
                      Order #{order.id.slice(0, 8)}
                    </h3>
                    <p className={`${libre.className} text-sm text-[#181818]/60 mt-1`}>
                      {new Date(order.created_at).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className={`${libre.className} text-lg font-medium`}>
                      ${order.total.toFixed(2)}
                    </p>
                    <span
                      className={`${libre.className} inline-block mt-1 px-3 py-1 rounded-full text-xs ${
                        order.status === 'completed'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>
                </div>

                {/* Order Items */}
                <div className="border-t border-[#DDD] pt-4">
                  <ul className={`${libre.className} space-y-2`}>
                    {order.order_items.map((item, idx) => (
                      <li key={idx} className="flex justify-between text-sm">
                        <span>
                          {item.product_title} × {item.quantity}
                        </span>
                        <span className="text-[#181818]/70">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* View Details Button */}
                <div className="mt-4 pt-4 border-t border-[#DDD]">
                  <Link
                    href={`/orders/${order.id}`}
                    className={`${libre.className} inline-flex items-center text-sm text-[#2F3A2E] hover:text-[#000] font-medium`}
                  >
                    View Details & Downloads
                    <span className="ml-1 text-lg leading-none">→</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}