"use client";

import Link from "next/link";
import { Gilda_Display, Libre_Franklin } from "next/font/google";

const gilda = Gilda_Display({ subsets: ["latin"], weight: "400" });
const libre = Libre_Franklin({ subsets: ["latin"], weight: ["400"] });

export default function HowItWorksPage() {
  return (
    <main className="bg-[#F8F6F2] text-[#181818]">
      {/* HEADER */}
      <section className="bg-[#2F3A2E] text-white relative">
        {/* Back to home (top-left) */}
        <div className="absolute top-6 left-6">
          <Link
            href="/"
            className={`${libre.className} text-white/80 hover:text-white text-sm flex items-center gap-2 transition`}
          >
            <span className="text-lg">←</span> Back to Home
          </Link>
        </div>

        <div className="max-w-6xl mx-auto px-6 md:px-10 pt-14 md:pt-16 pb-10 text-center">
          <h1 className={`${gilda.className} text-4xl sm:text-5xl md:text-6xl leading-tight`}>
            How it works
          </h1>
          <p className={`${libre.className} mt-3 max-w-3xl mx-auto text-white/80`}>
            A quick walkthrough on editing your template—watch the video, then
            follow the step-by-step guide below.
          </p>
        </div>
      </section>

      {/* VIDEO */}
      <section className="py-12 md:py-16">
        <div className="max-w-5xl mx-auto px-6 md:px-10">
          <div className="rounded-xl overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.12)] bg-black">
            {/* Put your video file in /public/videos/how-it-works.mp4 and poster in /public/videos/poster.jpg */}
            <video
              className="w-full h-auto"
              controls
              preload="metadata"
              // muted // (uncomment if you want to allow autoplay on some browsers)
              poster="/videos/poster.png"
            >
              <source src="/videos/video.mp4" type="video/mp4" />
              Your browser does not support the video tag.
              {/* Optional captions: put /public/videos/captions.vtt */}
              {/* <track kind="captions" src="/videos/captions.vtt" srcLang="en" label="English" default /> */}
            </video>
          </div>

          {/* Helper line under video */}
          <p className={`${libre.className} text-sm text-[#181818]/70 mt-3`}>
            Tip: You can pause the video and follow each step below.
          </p>
        </div>
      </section>

      {/* STEPS */}
      <section className="pb-18 md:pb-24">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <h2 className={`${gilda.className} text-3xl md:text-4xl`}>Step-by-step</h2>

          <ol className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {/* STEP 1 */}
            <li className="rounded-sm bg-white shadow-[0_10px_30px_rgba(0,0,0,0.08)] p-6 md:p-7 border border-[#E9E4DA]">
              <div className={`${libre.className} text-xs uppercase tracking-[0.18em] text-[#181818]/60`}>
                Step 1
              </div>
              <h3 className={`${gilda.className} mt-1 text-2xl`}>Download your files</h3>
              <p className={`${libre.className} mt-3 text-[#181818]/85 leading-relaxed`}>
                After purchase, download the ZIP/PDF package from your order email or the store
                page. Unzip to access the editable files and the quick-start guide.
              </p>
            </li>

            {/* STEP 2 */}
            <li className="rounded-sm bg-white shadow-[0_10px_30px_rgba(0,0,0,0.08)] p-6 md:p-7 border border-[#E9E4DA]">
              <div className={`${libre.className} text-xs uppercase tracking-[0.18em] text-[#181818]/60`}>
                Step 2
              </div>
              <h3 className={`${gilda.className} mt-1 text-2xl`}>Open in the editor</h3>
              <p className={`${libre.className} mt-3 text-[#181818]/85 leading-relaxed`}>
                Open the template in the specified editor (e.g., Canva/Illustrator/Photoshop).
                Use the included fonts or follow the font links in the guide.
              </p>
            </li>

            {/* STEP 3 */}
            <li className="rounded-sm bg-white shadow-[0_10px_30px_rgba(0,0,0,0.08)] p-6 md:p-7 border border-[#E9E4DA]">
              <div className={`${libre.className} text-xs uppercase tracking-[0.18em] text-[#181818]/60`}>
                Step 3
              </div>
              <h3 className={`${gilda.className} mt-1 text-2xl`}>Customize your details</h3>
              <p className={`${libre.className} mt-3 text-[#181818]/85 leading-relaxed`}>
                Edit names, dates, venue, and colors. Keep margins and safe areas intact for
                best print results. Use the guide for recommended sizes/bleeds.
              </p>
            </li>

            {/* STEP 4 */}
            <li className="rounded-sm bg-white shadow-[0_10px_30px_rgba(0,0,0,0.08)] p-6 md:p-7 border border-[#E9E4DA]">
              <div className={`${libre.className} text-xs uppercase tracking-[0.18em] text-[#181818]/60`}>
                Step 4
              </div>
              <h3 className={`${gilda.className} mt-1 text-2xl`}>Export for print or digital</h3>
              <p className={`${libre.className} mt-3 text-[#181818]/85 leading-relaxed`}>
                Export as high-resolution PDF (with bleed if required) for print, or PNG/JPG for
                digital sharing. Review the checklist before sending to print.
              </p>
            </li>

            {/* STEP 5 */}
            <li className="rounded-sm bg-white shadow-[0_10px_30px_rgba(0,0,0,0.08)] p-6 md:p-7 border border-[#E9E4DA]">
              <div className={`${libre.className} text-xs uppercase tracking-[0.18em] text-[#181818]/60`}>
                Step 5
              </div>
              <h3 className={`${gilda.className} mt-1 text-2xl`}>Print & share</h3>
              <p className={`${libre.className} mt-3 text-[#181818]/85 leading-relaxed`}>
                Print at home, use a local shop, or your favorite online printer. You can also
                share the digital files instantly with guests if you prefer paperless.
              </p>
            </li>
          </ol>
        </div>
      </section>
    </main>
  );
}
