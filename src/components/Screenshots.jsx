import { useState, useEffect } from "react";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";

const SHOTS = [
  { title: "Home Dashboard", desc: "Search products & browse 6 specialized portfolios", src: "/screenshots/home.png" },
  { title: "Product Catalog", desc: "Endo-Metabolic & therapeutic line details", src: "/screenshots/products.png" },
  { title: "Clinical Positioning", desc: "5-Step positioning framework & dosage guide", src: "/screenshots/calculator.png" },
];

export default function Screenshots() {
  const [activeIdx, setActiveIdx] = useState(null);

  useEffect(() => {
    if (activeIdx === null) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setActiveIdx(null);
      if (e.key === "ArrowRight") setActiveIdx((i) => (i + 1) % SHOTS.length);
      if (e.key === "ArrowLeft") setActiveIdx((i) => (i - 1 + SHOTS.length) % SHOTS.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIdx]);

  const active = activeIdx !== null ? SHOTS[activeIdx] : null;

  return (
    <section id="screenshots" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-3">App Screenshots</h2>
          <p className="text-slate-600 dark:text-slate-400">
            Explore the clean, mobile-first interface of Kalbe Product. Click any screen to preview.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          {SHOTS.map((shot, idx) => (
            <button
              key={shot.title}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className="text-left group rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-xl transition"
            >
              <div className="relative aspect-[9/16] bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <img
                  src={shot.src}
                  alt={shot.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 transition p-2.5 rounded-full bg-white/90 text-slate-900 shadow-lg">
                    <ZoomIn className="w-5 h-5" />
                  </span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-bold">{shot.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{shot.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {active && (
        <div
          onClick={() => setActiveIdx(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            className="relative max-w-sm w-full bg-white dark:bg-slate-900 rounded-2xl p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close preview"
              onClick={() => setActiveIdx(null)}
              className="absolute -top-3 -right-3 p-2 rounded-full bg-slate-900 text-white hover:bg-slate-700 transition shadow-lg"
            >
              <X className="w-4 h-4" />
            </button>
            <img src={active.src} alt={active.title} className="w-full rounded-xl" />
            <div className="flex items-center justify-between mt-3">
              <button
                type="button"
                aria-label="Previous screenshot"
                onClick={() => setActiveIdx((activeIdx - 1 + SHOTS.length) % SHOTS.length)}
                className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div className="text-center">
                <p className="font-bold text-sm">{active.title}</p>
                <p className="text-xs text-slate-500">{active.desc}</p>
              </div>
              <button
                type="button"
                aria-label="Next screenshot"
                onClick={() => setActiveIdx((activeIdx + 1) % SHOTS.length)}
                className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
