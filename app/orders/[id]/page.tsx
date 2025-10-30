"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Gilda_Display, Libre_Franklin } from "next/font/google";
import { useAuth } from "../../context/AuthContext";
import { createClient } from "../../../lib/supabase/client";

const gilda = Gilda_Display({ subsets: ["latin"], weight: "400" });
const libre = Libre_Franklin({ subsets: ["latin"], weight: ["400"] });

type OrderItem = {
  id: string;
  product_title: string;
  product_slug: string;
  quantity: number;
  price: number;
  pdf_url: string | null;
};

type Order = {
  id: string;
  total: number;
  status: string;
  created_at: string;
  email: string;
  order_items: OrderItem[];
};

export default function OrderDetailPage({ params }: { params: { id: string } }) {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState<string | null>(null);
  const supabase = createClient();

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login?redirect=/orders');
      return;
    }

    if (user) {
      fetchOrder();
    }
  }, [user, authLoading, params.id]);

  const fetchOrder = async () => {
    try {
      const { data, error } = await supabase
        .from('orders')
        .select(`
          id,
          total,
          status,
          created_at,
          email,
          order_items (
            id,
            product_title,
            product_slug,
            quantity,
            price,
            pdf_url
          )
        `)
        .eq('id', params.id)
        .single();

      if (error) throw error;

      setOrder(data);
    } catch (error) {
      console.error('Error fetching order:', error);
      router.push('/orders');
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async (item: OrderItem) => {
    if (!item.pdf_url) {
      alert('PDF not available for this product');
      return;
    }

    setDownloading(item.id);

    try {
      // Open PDF in new tab for download
      window.open(item.pdf_url, '_blank');
    } catch (error) {
      console.error('Download error:', error);
      alert('Failed to download. Please try again.');
    } finally {
      setDownloading(null);
    }
  };

  if (authLoading || loading) {
    return (
      <div className="bg-[#F8F6F2] min-h-screen flex items-center justify-center">
        <p className={`${libre.className} text-[#181818]/70`}>Loading...</p>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="bg-[#F8F6F2] min-h-screen flex items-center justify-center">
        <p className={`${libre.className} text-[#181818]/70`}>Order not found</p>
      </div>
    );
  }

  return (
    <main className="bg-[#F8F6F2] text-[#181818] min-h-screen">
      {/* Header */}
      <section className="bg-[#2F3A2E] text-white relative">
        <div className="absolute top-6 left-6">
          <Link
            href="/orders"
            className={`${libre.className} text-white/80 hover:text-white text-sm flex items-center gap-2 transition`}
          >
            <span className="text-lg">←</span> Back to Orders
          </Link>
        </div>

        <div className="max-w-6xl mx-auto px-6 py-14 md:py-16 text-center">
          <h1 className={`${gilda.className} text-4xl md:text-6xl`}>
            Order Details
          </h1>
          <p className={`${libre.className} mt-3 text-white/80`}>
            Order #{order.id.slice(0, 8)}
          </p>
        </div>
      </section>

      {/* Order Details */}
      <section className="max-w-4xl mx-auto px-6 md:px-10 py-16">
        {/* Order Info Card */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className={`${libre.className} text-sm font-medium text-[#181818]/60 mb-1`}>
                Order Date
              </h3>
              <p className={`${libre.className}`}>
                {new Date(order.created_at).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>
            </div>

            <div>
              <h3 className={`${libre.className} text-sm font-medium text-[#181818]/60 mb-1`}>
                Status
              </h3>
              <span
                className={`${libre.className} inline-block px-3 py-1 rounded-full text-sm ${
                  order.status === 'completed'
                    ? 'bg-green-100 text-green-800'
                    : 'bg-yellow-100 text-yellow-800'
                }`}
              >
                {order.status}
              </span>
            </div>

            <div>
              <h3 className={`${libre.className} text-sm font-medium text-[#181818]/60 mb-1`}>
                Email
              </h3>
              <p className={`${libre.className}`}>{order.email}</p>
            </div>

            <div>
              <h3 className={`${libre.className} text-sm font-medium text-[#181818]/60 mb-1`}>
                Total
              </h3>
              <p className={`${libre.className} text-2xl font-medium`}>
                ${order.total.toFixed(2)}
              </p>
            </div>
          </div>
        </div>

        {/* Order Items with Download */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className={`${gilda.className} text-2xl mb-6`}>Your Templates</h2>

          <div className="space-y-4">
            {order.order_items.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between p-4 border border-[#DDD] rounded-lg hover:border-[#2F3A2E] transition"
              >
                <div className="flex-1">
                  <h3 className={`${libre.className} font-medium text-lg`}>
                    {item.product_title}
                  </h3>
                  <p className={`${libre.className} text-sm text-[#181818]/60 mt-1`}>
                    Quantity: {item.quantity} × ${item.price.toFixed(2)}
                  </p>
                </div>

                <button
                  onClick={() => handleDownload(item)}
                  disabled={!item.pdf_url || downloading === item.id}
                  className={`${libre.className} flex items-center gap-2 bg-[#2F3A2E] text-white px-5 py-2.5 rounded-md hover:bg-[#3b4a3b] transition disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  {downloading === item.id ? (
                    'Downloading...'
                  ) : (
                    <>
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        />
                      </svg>
                      Download PDF
                    </>
                  )}
                </button>
              </div>
            ))}
          </div>

          {/* Help Text */}
          <div className="mt-6 p-4 bg-[#F8F6F2] rounded-lg">
            <p className={`${libre.className} text-sm text-[#181818]/70`}>
              <strong>Need help?</strong> Your templates are available for download at any time.
              If you have any issues, please contact us at support@notif.com
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-8 flex justify-center gap-4">
          <Link
            href="/orders"
            className={`${libre.className} border border-[#CCC] text-[#181818] px-6 py-3 rounded-sm hover:bg-white transition`}
          >
            View All Orders
          </Link>
          <Link
            href="/shop"
            className={`${libre.className} bg-[#2F3A2E] text-white px-6 py-3 rounded-sm hover:bg-[#3b4a3b] transition`}
          >
            Continue Shopping
          </Link>
        </div>
      </section>
    </main>
  );
}