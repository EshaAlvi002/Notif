// app/shop/page.tsx

"use client";

import Link from "next/link";
import Head from "next/head";
import { useState, useEffect } from "react";
import { Gilda_Display, Libre_Franklin } from "next/font/google";
import { useSearchParams, useRouter } from "next/navigation";
import { getProducts, Product } from "../../lib/supabase/products";

const gilda = Gilda_Display({ subsets: ["latin"], weight: "400" });
const libre = Libre_Franklin({ subsets: ["latin"], weight: ["400"] });

const CATS = [
  { key: "invitations", label: "invitations" },
  { key: "save-the-dates", label: "save the dates" },
  { key: "bundles", label: "bundles" },
] as const;

export default function ShopPage() {
  const params = useSearchParams();
  const router = useRouter();
  const [tab, setTab] = useState<(typeof CATS)[number]["key"]>("invitations");
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = params.get("tab");
    if (q === "invitations" || q === "save-the-dates" || q === "bundles") {
      setTab(q);
    }
  }, [params]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    const data = await getProducts();
    setProducts(data);
    setLoading(false);
  };

  const onSelectTab = (key: (typeof CATS)[number]["key"]) => {
    setTab(key);
    router.push(`/shop?tab=${encodeURIComponent(key)}`, { scroll: false });
  };

  const filtered = products.filter((p) => p.category === tab);

  // SEO Meta based on category
  const getMetaInfo = () => {
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://notif.com';
    
    switch (tab) {
      case "invitations":
        return {
          title: "Wedding Invitations - Digital Templates | Notif",
          description: "Browse our collection of elegant wedding invitation templates. Customizable, printable, and instant download. Create beautiful invitations for your special day.",
          keywords: "wedding invitations, digital invitations, printable invitations, wedding templates, elegant invitations",
          canonical: `${siteUrl}/shop?tab=invitations`,
        };
      case "save-the-dates":
        return {
          title: "Save The Date Cards - Wedding Templates | Notif",
          description: "Beautiful save the date templates for your wedding. Easy to customize, print-ready designs. Announce your special day with style.",
          keywords: "save the date, wedding cards, save the date templates, digital save the date, printable save the date",
          canonical: `${siteUrl}/shop?tab=save-the-dates`,
        };
      case "bundles":
        return {
          title: "Wedding Stationery Bundles - Complete Sets | Notif",
          description: "Complete wedding stationery bundles including invitations, save the dates, RSVP cards, and more. Coordinated designs for a cohesive wedding theme.",
          keywords: "wedding bundle, stationery bundle, wedding invitation set, complete wedding templates",
          canonical: `${siteUrl}/shop?tab=bundles`,
        };
      default:
        return {
          title: "Shop Wedding Stationery Templates | Notif",
          description: "Shop our collection of beautiful wedding stationery templates. Invitations, save the dates, and complete bundles. Customizable and instant download.",
          keywords: "wedding stationery, wedding templates, digital invitations, printable wedding cards",
          canonical: `${siteUrl}/shop`,
        };
    }
  };

  const metaInfo = getMetaInfo();

  return (
    <>
      <Head>
        {/* Primary Meta Tags */}
        <title>{metaInfo.title}</title>
        <meta name="title" content={metaInfo.title} />
        <meta name="description" content={metaInfo.description} />
        <meta name="keywords" content={metaInfo.keywords} />
        
        {/* Canonical URL */}
        <link rel="canonical" href={metaInfo.canonical} />
        
        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content={metaInfo.canonical} />
        <meta property="og:title" content={metaInfo.title} />
        <meta property="og:description" content={metaInfo.description} />
        <meta property="og:site_name" content="Notif" />
        
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={metaInfo.title} />
        <meta name="twitter:description" content={metaInfo.description} />

        {/* Structured Data for Collection Page */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "CollectionPage",
              "name": metaInfo.title,
              "description": metaInfo.description,
              "url": metaInfo.canonical,
              "breadcrumb": {
                "@type": "BreadcrumbList",
                "itemListElement": [
                  {
                    "@type": "ListItem",
                    "position": 1,
                    "name": "Home",
                    "item": process.env.NEXT_PUBLIC_SITE_URL || 'https://notif.com'
                  },
                  {
                    "@type": "ListItem",
                    "position": 2,
                    "name": "Shop",
                    "item": metaInfo.canonical
                  }
                ]
              }
            })
          }}
        />
      </Head>

      <main className="bg-[#F8F6F2] text-[#181818] min-h-screen">
        <section className="bg-[#2F3A2E] text-white relative">
          <div className="absolute top-6 left-6">
            <Link
              href="/"
              className={`${libre.className} text-white/80 hover:text-white text-sm flex items-center gap-2 transition`}
            >
              <span className="text-lg">←</span> Back to Home
            </Link>
          </div>

          <div className="max-w-7xl mx-auto px-6 md:px-10 py-14 md:py-16 text-center">
            <h1 className={`${gilda.className} text-4xl md:text-6xl leading-tight`}>Shop</h1>
            <p className={`${libre.className} mt-3 text-white/80 max-w-3xl mx-auto`}>
              Elegant wedding stationery templates designed to make your special day unforgettable.
            </p>
          </div>
        </section>

        {/* Category tabs */}
        <section className="border-b border-[#E1D8D8]">
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <nav className="flex items-center gap-6 py-5" role="tablist">
              {CATS.map((c) => (
                <button
                  key={c.key}
                  onClick={() => onSelectTab(c.key)}
                  role="tab"
                  aria-selected={tab === c.key}
                  className={`${libre.className} text-base tracking-wide pb-1 transition capitalize
                    ${tab === c.key ? "text-[#181818] border-b-2 border-[#181818]" : "text-[#181818]/60 hover:text-[#181818]"}
                  `}
                >
                  {c.label}
                </button>
              ))}
            </nav>
          </div>
        </section>

        {/* Product grid */}
        <section className="max-w-7xl mx-auto px-6 md:px-10 pb-24 py-10 min-h-[400px]">
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <p className={`${libre.className} text-[#181818]/70`}>Loading products...</p>
            </div>
          ) : filtered.length === 0 ? (
            <div className="flex items-center justify-center py-20">
              <p className={`${libre.className} text-[#181818]/70`}>No products found in this category.</p>
            </div>
          ) : (
            <>
              <div className="mb-6">
                <p className={`${libre.className} text-sm text-[#181818]/70`}>
                  Showing {filtered.length} {filtered.length === 1 ? 'product' : 'products'}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-14">
                {filtered.map((p) => (
                  <article key={p.slug} className="group">
                    <Link href={`/shop/${p.slug}`} className="block">
                      <div className="bg-white rounded-sm shadow-[0_10px_30px_rgba(0,0,0,0.06)] overflow-hidden">
                        <div className="relative w-full aspect-[4/5]">
                          <img
                            src={p.thumb}
                            alt={p.image_alt_texts?.[0] || p.title}
                            loading="lazy"
                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        </div>
                      </div>
                      <div className="mt-3 flex items-baseline justify-between">
                        <h3 className={`${gilda.className} text-[18px]`}>{p.title}</h3>
                        <span className={`${libre.className} text-[15px] text-[#181818]/70`}>
                          ${p.price}
                        </span>
                      </div>
                      <div className={`${libre.className} text-xs tracking-[0.14em] uppercase text-[#181818]/60 mt-1`}>
                        {p.category.replace("-", " ")}
                      </div>
                      {!p.in_stock && (
                        <div className="mt-2 inline-block bg-red-100 text-red-800 px-2 py-0.5 rounded-full text-xs font-medium">
                          Out of Stock
                        </div>
                      )}
                    </Link>
                  </article>
                ))}
              </div>
            </>
          )}
        </section>
      </main>
    </>
  );
}