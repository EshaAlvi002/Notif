// app/shop/[slug]/page.tsx

"use client";

import { use, useEffect, useRef, useState } from "react";
import { notFound, useRouter } from "next/navigation";
import Link from "next/link";
import Head from "next/head";
import { Gilda_Display, Libre_Franklin } from "next/font/google";
import { getProductBySlug, Product } from "../../../lib/supabase/products";
import { useCart } from "../../context/CartContext";

const gilda = Gilda_Display({ subsets: ["latin"], weight: "400" });
const libre = Libre_Franklin({ subsets: ["latin"], weight: ["400"] });

export default function ProductDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [idx, setIdx] = useState(0);
  const startX = useRef<number | null>(null);
  const router = useRouter();
  const { addToCart } = useCart();

  useEffect(() => {
    fetchProduct();
  }, [slug]);

  const fetchProduct = async () => {
    setLoading(true);
    const data = await getProductBySlug(slug);
    if (!data) {
      notFound();
    }
    setProduct(data);
    setLoading(false);
  };

  const wrap = (n: number) => {
    if (!product) return 0;
    return (n + product.images.length) % product.images.length;
  };

  const onTouchStart = (e: React.TouchEvent) => (startX.current = e.touches[0].clientX);
  const onTouchEnd = (e: React.TouchEvent) => {
    if (startX.current == null) return;
    const delta = e.changedTouches[0].clientX - startX.current;
    if (Math.abs(delta) > 40) setIdx((i) => wrap(i + (delta < 0 ? 1 : -1)));
    startX.current = null;
  };

  const generateStructuredData = () => {
    if (!product) return null;

    return {
      "@context": "https://schema.org",
      "@type": "Product",
      "name": product.meta_title || product.title,
      "description": product.meta_description || product.description,
      "image": product.images,
      "brand": {
        "@type": "Brand",
        "name": "Notif"
      },
      "offers": {
        "@type": "Offer",
        "url": `${process.env.NEXT_PUBLIC_SITE_URL || 'https://notif.com'}/shop/${product.slug}`,
        "priceCurrency": "USD",
        "price": product.price,
        "availability": product.in_stock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
        "seller": {
          "@type": "Organization",
          "name": "Notif"
        }
      },
      "category": product.category,
      "sku": product.slug,
    };
  };

  if (loading || !product) {
    return (
      <div className="bg-[#F8F6F2] min-h-screen flex items-center justify-center">
        <p className={`${libre.className} text-[#181818]/70`}>Loading...</p>
      </div>
    );
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://notif.com';
  const metaTitle = product.meta_title || product.title;
  const metaDescription = product.meta_description || product.description;
  const keywords = product.meta_keywords || `${product.category}, wedding stationery, ${product.title}`;
  const canonicalUrl = `${siteUrl}/shop/${product.slug}`;

  return (
    <>
      <Head>
        {/* Primary Meta Tags */}
        <title>{metaTitle} | Notif</title>
        <meta name="title" content={`${metaTitle} | Notif`} />
        <meta name="description" content={metaDescription} />
        <meta name="keywords" content={keywords} />
        
        {/* Canonical URL */}
        <link rel="canonical" href={canonicalUrl} />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="product" />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:title" content={metaTitle} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:image" content={product.thumb} />
        <meta property="og:site_name" content="Notif" />
        <meta property="product:price:amount" content={product.price.toString()} />
        <meta property="product:price:currency" content="USD" />
        <meta property="product:availability" content={product.in_stock ? "in stock" : "out of stock"} />
        
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content={canonicalUrl} />
        <meta name="twitter:title" content={metaTitle} />
        <meta name="twitter:description" content={metaDescription} />
        <meta name="twitter:image" content={product.thumb} />

        {/* Structured Data (JSON-LD) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(generateStructuredData()) }}
        />
      </Head>

      <main className="bg-[#F8F6F2] text-[#181818] min-h-screen">
        {/* Breadcrumb Navigation */}
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-6">
          <nav aria-label="Breadcrumb">
            <ol 
              className="flex items-center space-x-2 text-sm"
              itemScope 
              itemType="https://schema.org/BreadcrumbList"
            >
              <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
                <Link 
                  href="/" 
                  className={`${libre.className} text-[#181818]/70 hover:text-[#181818]`}
                  itemProp="item"
                >
                  <span itemProp="name">Home</span>
                </Link>
                <meta itemProp="position" content="1" />
              </li>
              <li className="text-[#181818]/40">/</li>
              <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
                <Link 
                  href="/shop" 
                  className={`${libre.className} text-[#181818]/70 hover:text-[#181818]`}
                  itemProp="item"
                >
                  <span itemProp="name">Shop</span>
                </Link>
                <meta itemProp="position" content="2" />
              </li>
              <li className="text-[#181818]/40">/</li>
              <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
                <Link 
                  href={`/shop?tab=${product.category}`} 
                  className={`${libre.className} text-[#181818]/70 hover:text-[#181818]`}
                  itemProp="item"
                >
                  <span itemProp="name">{product.category.replace(/-/g, ' ')}</span>
                </Link>
                <meta itemProp="position" content="3" />
              </li>
              <li className="text-[#181818]/40">/</li>
              <li 
                className={`${libre.className} text-[#181818]`}
                itemProp="itemListElement" 
                itemScope 
                itemType="https://schema.org/ListItem"
              >
                <span itemProp="name">{product.title}</span>
                <meta itemProp="position" content="4" />
              </li>
            </ol>
          </nav>
        </div>

        <article className="max-w-7xl mx-auto px-6 md:px-10 pb-24 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Product Images */}
          <div className="lg:col-span-7">
            <div
              className="relative overflow-hidden bg-white rounded-sm shadow-[0_10px_30px_rgba(0,0,0,0.06)]"
              onTouchStart={onTouchStart}
              onTouchEnd={onTouchEnd}
            >
              <div className="relative w-full aspect-[6/5]">
                {product.images.map((src, i) => {
                  const altText = product.image_alt_texts?.[i] || `${product.title} - Image ${i + 1}`;
                  return (
                    <img
                      key={src + i}
                      src={src}
                      alt={altText}
                      loading={i === 0 ? "eager" : "lazy"}
                      className={`absolute inset-0 w-full h-full object-cover transition-transform duration-500
                        ${i === idx ? "translate-x-0" : i < idx ? "-translate-x-full" : "translate-x-full"}`}
                    />
                  );
                })}
              </div>

              <button
                aria-label="Previous image"
                onClick={() => setIdx((i) => wrap(i - 1))}
                className="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white/90 hover:bg-white text-[#181818] shadow"
              >
                ‹
              </button>
              <button
                aria-label="Next image"
                onClick={() => setIdx((i) => wrap(i + 1))}
                className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white/90 hover:bg-white text-[#181818] shadow"
              >
                ›
              </button>

              <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2">
                {product.images.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setIdx(i)}
                    className={`h-1.5 w-6 rounded-full ${i === idx ? "bg-[#181818]" : "bg-[#D8D4CC]"}`}
                    aria-label={`Go to image ${i + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* Product Info Below Images */}
            <div className="mt-6">
              <div className="flex items-end justify-between gap-4">
                <h1 className={`${gilda.className} text-2xl md:text-3xl`}>{product.title}</h1>
                <div className={`${libre.className} text-lg text-[#181818]/80`}>
                  ${product.price}
                </div>
              </div>
              
              {!product.in_stock && (
                <div className="mt-2 inline-block bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium">
                  Out of Stock
                </div>
              )}

              <button
                className={`${gilda.className} mt-4 w-full md:w-auto bg-[#DAD4C8] text-brown px-8 py-3 rounded-sm hover:bg-[#D2C6B6] transition disabled:opacity-50 disabled:cursor-not-allowed`}
                onClick={() => {
                  if (product) {
                    addToCart(product);
                    router.push('/cart');
                  }
                }}
                disabled={!product.in_stock}
              >
                {product.in_stock ? 'Add to Cart' : 'Out of Stock'}
              </button>
            </div>
          </div>

          {/* Product Details */}
          <aside className="lg:col-span-5">
            <div className="lg:sticky lg:top-8">
              {/* Rich text description if available */}
              {product.formatted_description ? (
                <div 
                  className={`${libre.className} text-[#181818]/80 leading-relaxed prose prose-sm max-w-none`}
                  dangerouslySetInnerHTML={{ __html: product.formatted_description }}
                />
              ) : (
                <p className={`${libre.className} text-[#181818]/80 leading-relaxed`}>
                  {product.description}
                </p>
              )}

              <ul className={`${libre.className} mt-6 space-y-2 text-[#181818]/75`}>
                <li>• Editable text and colors</li>
                <li>• Optimized for print & digital</li>
                <li>• High-resolution exports (PDF/PNG)</li>
                <li>• Instant download after purchase</li>
              </ul>
            </div>
          </aside>
        </article>
      </main>
    </>
  );
}