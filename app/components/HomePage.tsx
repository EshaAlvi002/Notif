"use client";

import { useEffect, useRef, useState } from "react";
import { Gilda_Display, Libre_Franklin } from "next/font/google";
import { motion, useReducedMotion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useCart } from "../context/CartContext";
import { PRODUCTS } from "../shop/data";
import { useAuth } from "../context/AuthContext";
import { useAdmin } from "../../lib/hooks/useAdmin";
import Link from "next/link";

const gilda = Gilda_Display({
  subsets: ["latin"],
  weight: "400",
});

const libreFranklin = Libre_Franklin({
  subsets: ["latin"],
  weight: ["400"],
});

export default function Hero() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://notif.com';
  
  return (
    <>
      {/* Structured Data for Organization */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "Notif",
            "url": siteUrl,
            "logo": `${siteUrl}/logo.png`,
            "description": "Beautiful wedding stationery templates for modern couples",
            "sameAs": [
              "https://www.etsy.com/shop/Notif"
            ]
          })
        }}
      />

      {/* Structured Data for Website */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            "name": "Notif",
            "url": siteUrl,
            "potentialAction": {
              "@type": "SearchAction",
              "target": {
                "@type": "EntryPoint",
                "urlTemplate": `${siteUrl}/shop?search={search_term_string}`
              },
              "query-input": "required name=search_term_string"
            }
          })
        }}
      />

      <main className="text-white">
        {/* ===== HERO ===== */}
        <section className="relative w-full h-screen">
          {/* Background with proper alt text */}
          <div className="absolute inset-0">
            <img
              src="/hero-bg.jpg"
              alt="Elegant wedding flowers arrangement with white and pink blooms"
              className="w-full h-full object-cover"
              loading="eager"
              fetchPriority="high"
            />
            <div className="absolute inset-0 bg-black/50" />
          </div>

          {/* NAVBAR */}
          <nav className="absolute inset-x-0 top-0 z-20 h-20 px-8 text-white" role="navigation" aria-label="Main navigation">
            <div className="relative h-full">
              <div className="absolute -left-15 top-13 -translate-y-1/2 h-16 md:h-60 flex items-center">
                <img src="/logo.png" alt="Notif Logo - Wedding Stationery" className="h-50 block" />
              </div>

              {/* Centered nav links */}
            <ul className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 space-x-12 text-base font-medium">
              <li>
                <a href="/" className="hover:text-white/80">Home</a>
              </li>
              <li>
                <a href="/about" className="hover:text-white/80">About</a>
              </li>
              <li>
                <a
                  href="https://www.etsy.com/shop/Notif"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white/80"
                >
                  Contact
                </a>
              </li>
            </ul>

              <div className="absolute right-8 top-1/2 -translate-y-1/2 flex items-center space-x-3">
                <button
                  onClick={() => (window.location.href = "/shop")}
                  className="border border-white/50 text-white px-3 py-2 rounded-md text-sm hover:bg-white/10 transition"
                  aria-label="Shop wedding stationery templates"
                >
                  Shop Now
                </button>

                <button 
                  onClick={() => (window.location.href = "/cart")}
                  className="bg-[#232209]/60 text-white px-3 py-2 rounded-md text-sm hover:bg-[#2f2d16] transition"
                  aria-label="View shopping cart"
                >
                  View Cart
                </button>

                <AuthButton />
              </div>
            </div>
          </nav>

          {/* HERO CONTENT */}
          <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4">
            <h1 className="font-display uppercase tracking-tight leading-tight text-[34px] sm:text-5xl md:text-6xl drop-shadow-[0_1px_0_rgba(0,0,0,0.15)]">
              MADE TO BE
              <br className="hidden sm:block" />
              REMEMBERED
            </h1>

            <p className={`${gilda.className} max-w-3xl mx-auto text-center text-base md:text-lg leading-relaxed text-white/90 tracking-wide mt-5 md:mt-6`}>
              At Notif, we create digital wedding stationery that is both beautiful and effortless.
              From invitations to save-the-dates, each template is designed to be customized with ease,
              so you can focus on what truly matters—celebrating your day.
            </p>

            <div className="mt-10 flex space-x-4">
              <button
                onClick={() =>
                  document.getElementById("templates")?.scrollIntoView({ behavior: "smooth" })
                }
                className="border border-white/50 text-white px-5 py-2.5 rounded-md text-sm hover:bg-white/10 transition"
                aria-label="Browse wedding invitation templates"
              >
                Browse Templates
              </button>
            </div>
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[28vh] bg-gradient-to-b from-transparent to-[#2f392b]" />
        </section>

        <CenteredCalloutSection />
      </main>
    </>
  );
}

function AuthButton() {
  const { user, signOut, loading } = useAuth();
  const { isAdmin } = useAdmin(); // Add this import
  const [showMenu, setShowMenu] = useState(false);

  if (loading) {
    return (
      <div className="bg-white/10 text-white px-3 py-2 rounded-md text-sm">
        ...
      </div>
    );
  }

  if (!user) {
    return (
      <button
        onClick={() => (window.location.href = "/login")}
        className="bg-white/10 text-white px-3 py-2 rounded-md text-sm hover:bg-white/20 transition"
      >
        Sign In
      </button>
    );
  }

  return (
    <div className="relative">
      <button
        onClick={() => setShowMenu(!showMenu)}
        className="bg-white/10 text-white px-3 py-2 rounded-md text-sm hover:bg-white/20 transition flex items-center gap-2"
      >
        <div className="h-6 w-6 rounded-full bg-white/20 flex items-center justify-center text-xs">
          {user.user_metadata?.full_name?.[0]?.toUpperCase() || user.email?.[0]?.toUpperCase()}
        </div>
        <span className="hidden md:inline">{user.user_metadata?.full_name || "Account"}</span>
      </button>

      {showMenu && (
        <>
          <div 
            className="fixed inset-0 z-40" 
            onClick={() => setShowMenu(false)}
          />
          <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50">
            {isAdmin && (
              <Link
                href="/api/admin"
                className="block px-4 py-2 text-sm text-[#181818] hover:bg-[#F8F6F2] font-medium"
                onClick={() => setShowMenu(false)}
              >
                ⚙️ Admin Panel
              </Link>
            )}
            <Link
              href="/orders"
              className="block px-4 py-2 text-sm text-[#181818] hover:bg-[#F8F6F2]"
              onClick={() => setShowMenu(false)}
            >
              My Orders
            </Link>
            <button
              onClick={() => {
                signOut();
                setShowMenu(false);
              }}
              className="block w-full text-left px-4 py-2 text-sm text-[#181818] hover:bg-[#F8F6F2]"
            >
              Sign Out
            </button>
          </div>
        </>
      )}
    </div>
  );
}

/* ---------- Section below hero ---------- */
function CenteredCalloutSection() {
  return (
    <section className="relative bg-[#2f392b] py-4">
      {/* content container */}
      <div className="mx-auto max-w-6xl px-6 md:px-10 py-25 md:py-24">
        {/* Tagline */}
        <div className="text-center text-white/80 uppercase tracking-[0.18em] text-xs md:text-sm mb-6">
          OUR PROMISE
        </div>

        {/* Heading */}
        <h2 className="font-display text-center text-3xl sm:text-4xl md:text-5xl lg:text-[44px] leading-tight text-white">
          Designing Moments That
          <br className="hidden sm:block" />
          Last a Lifetime
        </h2>

        <p
          className={`${gilda.className} max-w-3xl mx-auto text-center text-base md:text-lg leading-relaxed text-white/90 tracking-wide mt-5 md:mt-6`}
        >
          From elegant stationery to bespoke details, we capture your story through timeless, thoughtful wedding stationery.
        </p>


      </div>

      <TemplatesShowcaseSection />
    </section>
  );
}


function TemplatesShowcaseSection() {
  const rootRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  // Variants for a cinematic entrance
  const wrapperVariants = {
    hidden: { opacity: 0, y: 24 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReducedMotion ? 0 : 1.0,
        ease: "easeOut", // Using a predefined easing function
      },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, y: 12, scale: 1.04, filter: "blur(6px)" },
    show: {
      opacity: 1,
      y: 0,
      scale: 1.0,
      filter: "blur(0px)",
      transition: {
        duration: prefersReducedMotion ? 0 : 1.6,
        ease: "easeOut"
      },
    },
  };

  return (
    <section ref={rootRef} className="relative overflow-hidden bg-[#e6efe6] text-[#1f2a1f]">
      {/* TOP blend: dark -> transparent to seam with previous section */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[18vh] bg-gradient-to-b from-[#2f392b] to-transparent" />

      {/* IMAGE — buttery smooth entrance */}
      <motion.div
        variants={imageVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }} // triggers a bit before fully in view
        className="relative w-full overflow-hidden transform-gpu will-change-[opacity,transform,filter]"
      >
        <img
          src="/templates-hero.jpg"
          alt="Save the Date card with decor"
          className="w-full h-auto object-cover select-none pointer-events-none"
        />
        {/* BOTTOM blend: image -> light background */}
        <div className="absolute inset-x-0 bottom-0 h-[30vh] bg-gradient-to-b from-transparent to-[#e6efe6]" />
      </motion.div>

      {/* TEXT — slight float-up */}
      <motion.div
        variants={wrapperVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
        className="relative z-10 text-center mt-16 md:mt-20 pb-24 px-6 md:px-0 transform-gpu will-change-[opacity,transform]"
      >
        <div className="text-[#1f2a1f]/70 uppercase tracking-[0.18em] text-xs md:text-sm font-medium mb-4">
          JUST FOR YOU
        </div>

        <p
          className={`${gilda.className} max-w-4xl mx-auto text-center text-xl md:text-2xl leading-relaxed text-[#1f2a1f] tracking-wide`}
        >
          Choose a design you love, personalize it in minutes, and download instantly.
          Print at home or share online—it’s that easy.
        </p>

        <div className="mt-8 flex items-center justify-center gap-6">
          <a
            href="/shop"
            className="border border-[#1f2a1f]/40 px-5 py-2 text-sm font-medium text-[#1f2a1f] hover:bg-[#1f2a1f]/5 transition"
          >
            Browse Designs
          </a>
          <a
            href="/how-it-works"
            className="inline-flex items-center text-sm font-medium text-[#1f2a1f] hover:text-[#000] transition"
          >
            See How It Works <span className="ml-1 text-lg leading-none">›</span>
          </a>
        </div>
      </motion.div>

      <TemplatesGridSection />
    </section>
  );
}



function TemplatesGridSection() {
  const router = useRouter();
  const { addToCart } = useCart();
  
  // Get first 6 products for initial display
  const displayedProducts = PRODUCTS.slice(0, 6);

  return (
    <section id="templates" className="relative bg-[#F8F6F2] text-[#181818]">
      <div className="mx-auto max-w-6xl px-6 md:px-10 pt-20 pb-28 md:pt-24 md:pb-32">

        {/* Overline */}
        <div className="text-center text-[#181818]/70 uppercase tracking-[0.18em] text-xs md:text-sm">
          Designs
        </div>

        {/* Heading */}
        <h2 className={`${gilda.className} text-center text-[40px] sm:text-[44px] md:text-[48px] leading-tight mt-3`}>
          Templates
        </h2>

        <p
          className={`${libreFranklin.className} mt-4 text-center text-[#181818]/70 text-[18px] md:text-[20px] lg:text-[17px]`}
        >
          Discover our curated collection of wedding stationery
        </p>

        {/* Grid */}
        <div className="mt-12 md:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-16 gap-y-16">
          {displayedProducts.map((product) => (
            <article key={product.slug}>
              {/* Image - clickable */}
              <div 
                className="rounded-sm overflow-hidden bg-white shadow-[0_10px_30px_rgba(0,0,0,0.10)] cursor-pointer"
                onClick={() => router.push(`/shop/${product.slug}`)}
              >
                <div className="relative w-full aspect-square">
                  <img
                    src={product.thumb}
                    alt={product.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              </div>

              {/* Meta - centered */}
              <div className="mt-5 text-center">
                <h3 
                  className={`${libreFranklin.className} text-[15px] cursor-pointer hover:text-[#181818]/70`}
                  onClick={() => router.push(`/shop/${product.slug}`)}
                >
                  {product.title}
                </h3>
                <div className={`${libreFranklin.className} text-[13px] text-[#181818]/60 mt-1`}>
                  {product.category.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                </div>
                <div className={`${libreFranklin.className} mt-2 text-[18px]`}>
                  ${product.price}
                </div>
              </div>

              {/* Add to cart button */}
              <button
                className={`${libreFranklin.className} mt-4 w-full rounded-sm border border-[#d9d4cb] bg-[#F8F6F2]/60 text-[#181818]/90 text-[14px] text-sm py-3 hover:bg-[#f7f4ef] transition`}
                onClick={() => {
                addToCart(product);
                router.push('/cart');
              }}
            >
              Add to Cart
              </button>
            </article>
          ))}
        </div>

        {/* View all */}
        <div className="mt-14 flex justify-center">
          <button
            onClick={() => router.push('/shop')}
            className={`${libreFranklin.className} inline-flex items-center rounded-sm border border-[#d9d4cb] bg-[#F8F6F2]/70 px-6 py-3 text-[#181818]/90 text-sm hover:bg-[#f7f4ef] transition`}
          >
            View all
          </button>
        </div>
      </div>

      <HowItWorksSection />
    </section>
  );
}

/* ---------- Section: How it works (after TemplatesGridSection) ---------- */
function HowItWorksSection() {
  const cards = [
    {
      id: 1,
      title: "Choose your template",
      desc: "Browse our collection and select the design that speaks to your style",
      img: "/a.jpg", // replace with your image
    },
    {
      id: 2,
      title: "Customize your details",
      desc: "Personalize your template with your wedding information",
      img: "/b.jpg",
    },
    {
      id: 3,
      title: "Download and print",
      desc: "Instantly receive your digital files ready for printing",
      img: "/c.jpg",
    },
  ];

  return (
    <section id="how-it-works" className="bg-white">
      {/* Header */}
      <div className="mx-auto max-w-6xl px-6 md:px-10 pt-20 md:pt-24">
        <div className="text-center">
          <div className="text-center text-[#181818]/70 uppercase tracking-[0.18em] text-xs md:text-sm">
            Process
          </div>
          <h2
            className={`${gilda.className} mt-4 text-4xl md:text-5xl lg:text-6xl text-[#181818]`}
          >
            How it works
          </h2>
          <p
            className={`${libreFranklin.className} mt-4 text-center text-[#181818]/70 text-[18px] md:text-[20px] lg:text-[17px]`}
          >
            Create your perfect wedding stationery in three simple steps
          </p>


        </div>
      </div>

      {/* Cards */}
      <div className="mx-auto max-w-6xl px-6 md:px-10 mt-10 md:mt-14 pb-20 md:pb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {cards.map((c) => (
            <article
              key={c.id}
              className="relative rounded-sm overflow-hidden bg-black/5 shadow-[0_10px_30px_rgba(0,0,0,0.10)]"
            >
              <img
                src={c.img}
                alt={c.title}
                className="w-full md:w-[420px] h-[280px] md:h-[340px] lg:h-[360px] object-cover mx-auto"
              />


              {/* Dark overlay */}
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.55)_0%,rgba(0,0,0,0.38)_45%,rgba(0,0,0,0.55)_100%)]" />

              {/* Content */}
              <div className="absolute inset-0 p-6 md:p-7 lg:p-8 flex flex-col">
                {/* Icon */}
                <div className="text-white/95">
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M12 2 3 7v10l9 5 9-5V7l-9-5Z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M12 22V12"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="m3 7 9 5 9-5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                {/* Title */}
                <h3
                  className={`${gilda.className} mt-6 text-white text-3xl md:text-[34px] leading-tight`}
                >
                  {c.title}
                </h3>

                {/* Description */}
                <p className={`${libreFranklin.className} mt-4 text-[#ffffff]/75 text-[18px] md:text-[20px] lg:text-[16px]`}>
                  {c.desc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <TestimonialsSection />
    </section>
  );
}

/* ---------- Section: Testimonials (after HowItWorksSection) ---------- */
function TestimonialsSection() {
  const testimonials = [
    {
      id: 1,
      quote:
        "Notif made our wedding stationery process incredibly smooth and stress-free",
      name: "Sarah and Michael",
      role: "Married in Sydney",
      avatar: "/q.png", // replace with your asset
    },
    {
      id: 2,
      quote: "The templates are beautiful and so easy to customize, I absolutely loved them.",
      name: "Emma Thompson",
      role: "Bride, Melbourne",
      avatar: "/q.png",
    },
    {
      id: 3,
      quote:
        "Affordable and elegant design that perfectly captured our wedding vision",
      name: "David Rodriguez",
      role: "Groom, Brisbane",
      avatar: "/q.png",
    },
  ];

  return (
    <section className="bg-white">
      {/* Header */}
      <div className="mx-auto max-w-6xl px-6 md:px-10 pt-20 md:pt-24">
        <div className="text-center">
          <h2 className={`${gilda.className} text-4xl md:text-5xl lg:text-6xl text-[#181818]`}>
            What couples say
          </h2>
          <p className={`${libreFranklin.className} mt-3 text-[#181818]/70 text-[18px] text-sm md:text-base`}>
            Real stories from our happy couples
          </p>
        </div>
      </div>

      {/* Cards */}
      <div className="mx-auto max-w-6xl px-6 md:px-10 mt-12 md:mt-16 pb-20 md:pb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((t) => (
            <article
              key={t.id}
              className={`${libreFranklin.className} bg-[#F1F1F1]/50 border border-[#E3E0DA] rounded-sm p-6 md:p-7 lg:p-8`}
            >
              {/* Stars */}
              <div className="flex items-center text-[#111]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg
                    key={i}
                    viewBox="0 0 24 24"
                    className="h-5 w-5 md:h-5.5 md:w-5.5"
                    aria-hidden="true"
                  >
                    <path
                      d="M12 3.7 14.7 9l5.8.8-4.2 4.1 1 5.8L12 16.6 6.7 19.7l1-5.8L3.5 9.8 9.3 9l2.7-5.3Z"
                      fill="currentColor"
                    />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <p className="mt-4 text-[#181818] text-[15px] md:text-base leading-relaxed">
                {t.quote}
              </p>

              {/* Author */}
              <div className="mt-6 flex items-center">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="h-10 w-10 rounded-full object-cover"
                />
                <div className="ml-3">
                  <div className="font-semibold text-[#181818]">
                    {t.name}
                  </div>
                  <div className="text-[#181818]/60 text-sm">
                    {t.role}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      <CollectionsSection />
    </section>
  );
}

/* ---------- Section: Collections (after TestimonialsSection) ---------- */
function CollectionsSection() {
  const collections = [
    {
      id: 1,
      title: "Invitations",
      desc: "Our invitation templates set the tone for your day—elegant, customizable, and ready in minutes. Make sure your guests feel the beauty of your wedding from the very first glance.",
      img: "/f.png",
    },
    {
      id: 2,
      title: "Save the Dates",
      desc: "Mark your special day in a way that feels both timeless and personal. Simple to customize and easy to send, our save-the-dates let you share your joy without the stress.",
      img: "/4.jpg",
    },
    {
      id: 3,
      title: "Bundles",
      desc: "Keep every detail beautifully consistent with matching bundles. From invitations to save-the-dates and beyond, each set brings harmony and ease to your planning.",
      img: "/a.jpg",
    },
  ];

  return (
    <section className="bg-[#E9EEE6] text-[#181818]">
      {/* Header */}
      <div className="mx-auto max-w-6xl px-6 md:px-10 pt-20 md:pt-24 text-center">
        <p
          className={`${libreFranklin.className} text-center text-[#181818]/70 uppercase tracking-[0.18em] text-xs md:text-sm`}
        >
          Find the perfect design for your day
        </p>
        <h2
          className={`${gilda.className} mt-3 text-4xl md:text-5xl lg:text-6xl leading-tight`}
        >
          Explore our most-loved collections
        </h2>
        <p
          className={`${libreFranklin.className} mt-5 max-w-3xl mx-auto text-[15px] md:text-base text-[#181818]/80 leading-relaxed`}
        >
          Browse our stationery collections and discover the designs that feel like
          you—crafted to reflect your style and made to celebrate your story.
        </p>
      </div>

      {/* Grid */}
      <div className="mx-auto max-w-7xl px-6 md:px-7 mt-14 md:mt-16 pb-20 md:pb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {collections.map((c) => {
            // map title -> tab key
            const tabKey =
              c.title === "Invitations"
                ? "invitations"
                : c.title === "Save the Dates"
                ? "save-the-dates"
                : "bundles";

            return (
              <article key={c.id} className="text-center group">
                <Link href={`/shop?tab=${encodeURIComponent(tabKey)}`} className="block">
                  <div className="overflow-hidden rounded-sm bg-white shadow-[0_10px_30px_rgba(0,0,0,0.08)]">
                    <div className="relative w-full h-[280px] md:h-[340px]">
                      <img
                        src={c.img}
                        alt={c.title}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  </div>

                  <h3 className={`${gilda.className} mt-6 text-2xl md:text-[26px] leading-tight`}>
                    {c.title}
                  </h3>

                  <p
                    className={`${libreFranklin.className} mt-3 text-[15px] md:text-base text-[#181818]/80 leading-relaxed max-w-[40ch] mx-auto`}
                  >
                    {c.desc}
                  </p>
                </Link>
              </article>
            );
          })}
        </div>


        {/* Buttons */}
        <div className="mt-10 flex items-center justify-center gap-4 flex-wrap">
          <a
            href="/shop"
            className={`${libreFranklin.className} inline-flex items-center justify-center rounded-sm border border-[#cfcfcf] bg-[#f8f6f2] text-[#181818] text-sm px-5 py-3 hover:bg-white transition`}
          >
            Shop All Templates <span className="ml-1 text-lg leading-none">›</span>
          </a>
        </div>
      </div>
      <CTAJourneySection />
    </section>
  );
}

/* ---------- Section: CTA Hero (after CollectionsSection) ---------- */
function CTAJourneySection() {
  return (
    <section className="bg-[#2F3A2E] text-white">
      {/* Top copy */}
      <div className="mx-auto max-w-4xl px-6 pt-16 md:pt-24 text-center">
        <h2
          className={`${gilda.className} text-3xl sm:text-4xl md:text-5xl leading-tight`}
        >
          Start your wedding stationery
          <br className="hidden sm:block" />
          journey
        </h2>

        <p
          className={`${libreFranklin.className} mt-3 md:mt-4 text-white/80 text-sm md:text-base`}
        >
          Find the perfect template that tells your unique love story
        </p>

        {/* Buttons */}
        <div className="mt-6 flex items-center justify-center gap-3">
          <a
            href="/how-it-works"
            className={`${libreFranklin.className} inline-flex items-center rounded-sm bg-[#5E7A5E]/80 hover:bg-[#5E7A5E] text-white text-sm px-4 py-2 transition`}
          >
            Learn More
          </a>
        </div>
      </div>

      {/* Larger, softened image */}
      <div className="mx-auto max-w-8xl px-6 md:px-20 py-12 md:py-16">
        <div className="bg-[#2F3A2E] p-3 sm:p-4 md:p-6 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.25)]">
          <img
            src="/600.jpg" // replace with your actual image
            alt="Wedding table setting"
            className="w-full h-[520px] md:h-[620px] lg:h-[700px] object-cover rounded-xl transition-all duration-700 ease-[cubic-bezier(.22,.61,.36,1)]"
          />
        </div>
      </div>
      <SiteFooter />
    </section>
  );
}

/* ---------- Section: Footer (after CTAJourneySection) ---------- */
function SiteFooter() {
  return (
    <footer className="bg-[#2F3A2E] text-white/85">
      <div className="mx-auto max-w-8xl px-6 md:px-20 pt-14 md:pt-20 pb-10">
        {/* Top grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand + newsletter */}
          <div className="md:col-span-5">
            {/* Logo */}
            <div className="flex items-center">
              {/* swap to your logo asset if you have one */}
              <img src="/logo2.png" alt="Notif" className="h-20 w-auto md:h-15 -ml-2" />
            </div>

            <p className={`${libreFranklin.className} mt-5 text-white/80`}>
              Stay updated with our latest designs and wedding inspiration
            </p>

            {/* Newsletter */}
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-4 flex w-full max-w-xl"
            >
              <input
                type="email"
                required
                aria-label="Email"
                placeholder="Email"
                className={`${libreFranklin.className} w-full rounded-sm border border-white/15 bg-white/5 placeholder-white/50 text-white/90 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-white/30`}
              />
              <button
                type="submit"
                className={`${libreFranklin.className} ml-3 rounded-sm border border-white/20 bg-white/10 px-5 py-3 text-white hover:bg-white/15 transition`}
              >
                Subscribe
              </button>
            </form>

            <p className={`${libreFranklin.className} mt-2 text-[12px] text-white/60 max-w-xl`}>
              By subscribing, you agree to our privacy policy and consent to receive updates
            </p>
          </div>

          {/* Link columns */}
          <nav className="md:col-span-3">
            <h4 className="font-semibold text-white mb-3">Company</h4>
            <ul className={`${libreFranklin.className} space-y-3`}>
              <li><a href="/about" className="hover:text-white">About us</a></li>
              <li><a href="https://www.etsy.com/shop/Notif" className="hover:text-white">Contact</a></li>
            </ul>
          </nav>

          <nav className="md:col-span-2">
            <h4 className="font-semibold text-white mb-3">Resources</h4>
            <ul className={`${libreFranklin.className} space-y-3`}>
              <li><a href="/how-it-works" className="hover:text-white">Tutorials</a></li>
            </ul>
          </nav>

          {/* Social */}
          <div className="md:col-span-2">
            <h4 className="font-semibold text-white mb-3">Follow us</h4>
            <ul className={`${libreFranklin.className} space-y-3`}>
              <li className="flex items-center gap-3">
                <SocialIcon name="etsy" />
                <a href="https://www.etsy.com/shop/Notif" className="hover:text-white">Etsy</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-12 h-px w-full bg-white/15" />

        {/* Bottom row */}
        <div className={`${libreFranklin.className} mt-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4`}>
          <div className="text-white/70">© 2024 Notif. All rights reserved</div>
          <ul className="flex flex-wrap items-center gap-x-8 gap-y-2 text-white/80">
            <li><a href="#" className="hover:text-white">Privacy policy</a></li>
            <li><a href="#" className="hover:text-white">Terms of service</a></li>
            <li><a href="#" className="hover:text-white">Cookies</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

/* --- Minimal social icons (inline SVGs) --- */
function SocialIcon({ name }: { name: "etsy" }) {
  const common = "h-5 w-5 text-white";
  switch (name) {
    case "etsy":
      // Monochrome Etsy "E" inside a rounded square
      return (
        <svg viewBox="0 0 24 24" className={common} aria-hidden="true">
          {/* rounded square container */}
          <rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="3"
            ry="3"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          {/* stylized E */}
          <path
            d="M10 7h7M10 12h6M10 17h7M10 7v10"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

