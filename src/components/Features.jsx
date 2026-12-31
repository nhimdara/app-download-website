import { Calculator, Pill, BookOpen, WifiOff, Activity, Shield } from "lucide-react";

const FEATURES = [
  {
    icon: Pill,
    title: "Complete Product Catalog",
    desc: "Quickly search therapeutic lines including Oncology, Cerebrovascular, Endo-Metabolic, and Hospital Line.",
  },
  {
    icon: Calculator,
    title: "Pediatric Dosage Calculator",
    desc: "Built-in weight-based dosing reference designed for quick clinical verification.",
  },
  {
    icon: BookOpen,
    title: "Mednut Preparation Guide",
    desc: "Step-by-step clinical preparation guides and positioning framework cards.",
  },
  {
    icon: Activity,
    title: "Clinical Comparisons",
    desc: "Clear side-by-side comparison sections to support informed medical decisions.",
  },
  {
    icon: WifiOff,
    title: "100% Offline Ready",
    desc: "All core references and product assets are bundled directly inside the APK.",
  },
  {
    icon: Shield,
    title: "Lightweight & Secure",
    desc: "Production-signed release APK built with Capacitor for smooth Android performance.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 bg-white dark:bg-slate-900/50 border-y border-slate-200/60 dark:border-slate-800/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-3">Powerful App Features</h2>
          <p className="text-slate-600 dark:text-slate-400">
            Everything healthcare professionals need for fast, reliable product information on Android.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-400 dark:hover:border-emerald-600 transition group"
            >
              <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-950/70 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-4 group-hover:scale-105 transition">
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg mb-2">{title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
