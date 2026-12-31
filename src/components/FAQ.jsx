import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { APP_INFO } from "../config/appInfo";

const FAQS = [
  {
    q: "Why does Android show a warning when installing an APK?",
    a: "Android displays a standard security prompt for apps downloaded outside the Google Play Store. Tap 'Settings' or 'Allow from this source' and continue with Install.",
  },
  {
    q: "Which Android versions are supported?",
    a: `${APP_INFO.name} (${APP_INFO.version}) is compatible with ${APP_INFO.minAndroid} (API level 24) and newer, targeting ${APP_INFO.targetSdk}.`,
  },
  {
    q: "Does the app work offline?",
    a: "Yes. Product guides, therapeutic catalogs, Mednut preparation guides, and the pediatric dosage calculator are packaged locally inside the APK for offline use.",
  },
  {
    q: "Is app-debug.apk available here?",
    a: "No. Only the production release build (app-release.apk) is hosted publicly for end users.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-center mb-10">
          Frequently Asked Questions
        </h2>
        <div className="space-y-3">
          {FAQS.map((item, idx) => (
            <div
              key={item.q}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpen(open === idx ? -1 : idx)}
                className="w-full px-6 py-4 text-left font-bold flex items-center justify-between gap-4"
              >
                <span>{item.q}</span>
                <ChevronDown
                  className={`w-5 h-5 shrink-0 transition-transform ${open === idx ? "rotate-180 text-emerald-600" : ""}`}
                />
              </button>
              {open === idx && (
                <p className="px-6 pb-5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
