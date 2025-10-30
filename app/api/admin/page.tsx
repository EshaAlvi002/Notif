//app/api/admin/page.tsx

"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Gilda_Display, Libre_Franklin } from "next/font/google";
import { useAdmin } from "../../../lib/hooks/useAdmin";
import { getProducts, Product } from "../../../lib/supabase/products";

const gilda = Gilda_Display({ subsets: ["latin"], weight: "400" });
const libre = Libre_Franklin({ subsets: ["latin"], weight: ["400"] });

export default function AdminPanel() {
  const { isAdmin, loading: adminLoading } = useAdmin();
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!adminLoading && !isAdmin) {
      router.push("/");
      return;
    }

    if (isAdmin) {
      fetchProducts();
    }
  }, [isAdmin, adminLoading]);

  const fetchProducts = async () => {
    const data = await getProducts();
    setProducts(data);
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return;

    try {
      const response = await fetch(`/api/admin/products?id=${id}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error("Failed to delete");

      setProducts(products.filter((p) => p.id !== id));
      alert("Product deleted successfully!");
    } catch (error) {
      console.error("Delete error:", error);
      alert("Failed to delete product");
    }
  };

  if (adminLoading || loading) {
    return (
      <div className="bg-[#F8F6F2] min-h-screen flex items-center justify-center">
        <p className={`${libre.className} text-[#181818]/70`}>Loading...</p>
      </div>
    );
  }

  return (
    <main className="bg-[#F8F6F2] text-[#181818] min-h-screen">
      {/* Header */}
      <section className="bg-[#2F3A2E] text-white">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className={`${gilda.className} text-3xl md:text-4xl`}>Admin Panel</h1>
              <p className={`${libre.className} mt-2 text-white/80`}>
                Manage your products and shop
              </p>
            </div>
            <div className="flex gap-3">
              <Link
                href="/"
                className={`${libre.className} border border-white/50 text-white px-4 py-2 rounded-md text-sm hover:bg-white/10 transition`}
              >
                View Site
              </Link>
              <Link
                href="/admin/add-product"
                className={`${libre.className} bg-white text-[#2F3A2E] px-4 py-2 rounded-md text-sm hover:bg-white/90 transition font-medium`}
              >
                + Add Product
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Products Table */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-10">
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="px-6 py-4 border-b border-[#DDD]">
            <h2 className={`${gilda.className} text-xl`}>All Products ({products.length})</h2>
          </div>

          {products.length === 0 ? (
            <div className="p-10 text-center">
              <p className={`${libre.className} text-[#181818]/70`}>
                No products yet. Add your first product!
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className={`${libre.className} w-full`}>
                <thead className="bg-[#F8F6F2]">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-[#181818]/70 uppercase tracking-wider">
                      Product
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-[#181818]/70 uppercase tracking-wider">
                      Category
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-[#181818]/70 uppercase tracking-wider">
                      Price
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-[#181818]/70 uppercase tracking-wider">
                      PDF
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-[#181818]/70 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DDD]">
                  {products.map((product) => (
                    <tr key={product.id} className="hover:bg-[#F8F6F2]/50">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={product.thumb}
                            alt={product.title}
                            className="w-12 h-12 object-cover rounded"
                          />
                          <div>
                            <div className="font-medium">{product.title}</div>
                            <div className="text-xs text-[#181818]/60">{product.slug}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <span className="px-2 py-1 rounded-full bg-[#E9EEE6] text-[#181818]/80">
                          {product.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm font-medium">${product.price}</td>
                      <td className="px-6 py-4 text-sm">
                        {product.pdf_url ? (
                          <span className="text-green-600">✓</span>
                        ) : (
                          <span className="text-red-600">✗</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-right text-sm space-x-2">
                        <Link
                          href={`/admin/edit-product/${product.id}`}
                          className="text-[#2F3A2E] hover:underline"
                        >
                          Edit
                        </Link>
                        <button
                          onClick={() => handleDelete(product.id)}
                          className="text-red-600 hover:underline"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}