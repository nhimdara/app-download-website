import { Download, FileCheck, ShieldAlert, Info } from "lucide-react";
import { APP_INFO } from "../config/appInfo";

const STEPS = [
  {
    step: "Step 1",
    title: "Download",
    icon: Download,
    desc: `Click the Download APK button above to save ${APP_INFO.downloadFilename} (${APP_INFO.fileSize}) to your Android phone.`,
  },
  {
    step: "Step 2",
    title: "Install",
    icon: FileCheck,
    desc: "Open the downloaded APK file from your browser downloads or Android File Manager.",
  },
  {
    step: "Step 3",
    title: "Allow Installation",
    icon: ShieldAlert,
    desc: "If Android asks for permission, allow installation from this source and tap Install.",
  },
];

export default function InstallGuide() {
  return (
    <section id="install" className="py-20 bg-white dark:bg-slate-900/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-3">How to Install</h2>
          <p className="text-slate-600 dark:text-slate-400">
            Follow these three simple steps to install {APP_INFO.name} on your Android device.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {STEPS.map(({ step, title, icon: Icon, desc }) => (
            <div
              key={step}
              className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center hover:border-emerald-400 dark:hover:border-emerald-700 transition"
            >
              <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-600 text-white flex items-center justify-center mb-4 shadow-lg shadow-emerald-600/20">
                <Icon className="w-7 h-7" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                {step}
              </span>
              <h3 className="text-xl font-bold mt-1 mb-2">{title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 max-w-3xl mx-auto flex items-start gap-3 p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 text-xs sm:text-sm text-emerald-900 dark:text-emerald-200">
          <Info className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
          <p>
            <strong>Important:</strong> A website cannot silently install an Android APK. For your
            security, Android always requires you to confirm installation on your device.
          </p>
        </div>
      </div>
    </section>
  );
}
