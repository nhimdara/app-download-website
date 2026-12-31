import { Download, ChevronDown, CheckCircle2, Loader2 } from "lucide-react";
import { APP_INFO } from "../config/appInfo";

export default function Hero({ downloadState }) {
  const { downloading, progress, startDownload } = downloadState;

  return (
    <section className="relative overflow-hidden bg-grid py-16 sm:py-24">
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-teal-500/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-12 items-center relative">
        <div>
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-xs font-semibold mb-6 border border-emerald-200 dark:border-emerald-800">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Official Production Release • {APP_INFO.version} ({APP_INFO.fileSize})
          </span>

          <div className="flex items-center gap-4 mb-5">
            <img
              src="/images/app-icon.png"
              alt={APP_INFO.name}
              className="w-16 h-16 rounded-2xl shadow-lg shadow-emerald-600/20 border border-slate-200/70 dark:border-slate-800"
            />
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">{APP_INFO.name}</h2>
              <p className="text-xs font-mono text-slate-500 dark:text-slate-400">{APP_INFO.packageId}</p>
            </div>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.12] mb-5">
            Clinical Product Guide in{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">
              Your Pocket
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 mb-8 max-w-xl leading-relaxed">
            Fast, offline-ready Android application for healthcare professionals. Browse Kalbe
            pharmaceutical catalogs, therapeutic lines, Mednut preparation guides, and calculate
            pediatric dosages with ease.
          </p>

          <div className="flex flex-wrap gap-4">
            <button
              type="button"
              onClick={startDownload}
              disabled={downloading}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 disabled:opacity-80 text-white font-bold shadow-lg shadow-emerald-600/25 transition transform hover:-translate-y-0.5"
            >
              {downloading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Downloading {progress}%
                </>
              ) : (
                <>
                  <Download className="w-5 h-5" />
                  Download for Android
                </>
              )}
            </button>
            <a
              href="#features"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 font-semibold transition"
            >
              Learn More
              <ChevronDown className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Phone Mockup */}
        <div className="flex justify-center">
          <div className="w-[270px] sm:w-[295px] rounded-[2.75rem] border-[10px] border-slate-900 dark:border-slate-800 bg-slate-950 shadow-2xl overflow-hidden">
            <div className="bg-slate-900 dark:bg-slate-800 h-6 flex items-center justify-center">
              <div className="w-20 h-3.5 bg-slate-950 rounded-full" />
            </div>
            <img
              src="/screenshots/home.png"
              alt={`${APP_INFO.name} mobile app preview`}
              className="w-full aspect-[412/860] object-cover object-top block"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
