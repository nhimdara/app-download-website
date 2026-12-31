import { QRCodeSVG } from "qrcode.react";
import { Download, Smartphone, HardDrive, ShieldCheck, CheckCircle2, Loader2 } from "lucide-react";
import { APP_INFO } from "../config/appInfo";

export default function DownloadSection({ downloadCount, downloadState }) {
  const { downloading, progress, loadedMB, totalMB, downloaded, startDownload } = downloadState;

  const apkUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}${APP_INFO.apkPath}`
      : APP_INFO.apkPath;

  return (
    <section id="download" className="py-20 bg-gradient-to-br from-emerald-600 to-teal-700 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 sm:p-12 grid lg:grid-cols-3 gap-10 items-center">
          <div className="lg:col-span-2 space-y-6">
            <div>
              <span className="inline-block text-xs font-mono bg-white/15 px-3 py-1 rounded-full mb-3">
                Package: {APP_INFO.packageId}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold">
                Download {APP_INFO.name} APK
              </h2>
            </div>

            <p className="text-emerald-50/90 max-w-xl">
              Direct production release ({APP_INFO.downloadFilename}). Safe, verified, and
              accessible from any Android mobile browser.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
              <div className="bg-white/10 rounded-xl p-3">
                <ShieldCheck className="w-4 h-4 mb-1 text-emerald-200" />
                <p className="text-xs opacity-75">Version</p>
                <p className="font-bold">{APP_INFO.version} (Build {APP_INFO.versionCode})</p>
              </div>
              <div className="bg-white/10 rounded-xl p-3">
                <HardDrive className="w-4 h-4 mb-1 text-emerald-200" />
                <p className="text-xs opacity-75">File Size</p>
                <p className="font-bold">{APP_INFO.fileSize}</p>
              </div>
              <div className="bg-white/10 rounded-xl p-3">
                <Smartphone className="w-4 h-4 mb-1 text-emerald-200" />
                <p className="text-xs opacity-75">Compatibility</p>
                <p className="font-bold">{APP_INFO.minAndroid}</p>
              </div>
              <div className="bg-white/10 rounded-xl p-3">
                <Download className="w-4 h-4 mb-1 text-emerald-200" />
                <p className="text-xs opacity-75">Downloads</p>
                <p className="font-bold">{downloadCount.toLocaleString()}</p>
              </div>
            </div>

            {downloading && (
              <div className="bg-emerald-950/40 rounded-2xl p-4 space-y-2 border border-white/15">
                <div className="flex justify-between text-xs font-semibold">
                  <span>Downloading {APP_INFO.downloadFilename}...</span>
                  <span>{progress}% ({loadedMB} / {totalMB} MB)</span>
                </div>
                <div className="w-full h-2.5 bg-white/20 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-white rounded-full transition-all duration-150"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={startDownload}
                disabled={downloading}
                className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-white text-emerald-700 hover:bg-emerald-50 disabled:opacity-80 font-extrabold text-lg shadow-xl transition transform hover:-translate-y-0.5"
              >
                {downloading ? (
                  <>
                    <Loader2 className="w-6 h-6 animate-spin" />
                    Downloading ({progress}%)
                  </>
                ) : (
                  <>
                    <Download className="w-6 h-6" />
                    Download APK
                  </>
                )}
              </button>

              {downloaded && (
                <span className="inline-flex items-center gap-2 text-sm font-semibold bg-emerald-900/50 px-4 py-2.5 rounded-xl border border-emerald-400/30">
                  <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
                  Download complete! Open {APP_INFO.downloadFilename} to install.
                </span>
              )}
            </div>

            <p className="text-xs text-emerald-100/80">
              Having trouble on a mobile browser? Use the{" "}
              <a
                href={APP_INFO.apkPath}
                download={APP_INFO.downloadFilename}
                className="underline font-semibold hover:text-white"
              >
                direct APK download link
              </a>
              .
            </p>
          </div>

          <div className="flex flex-col items-center justify-center bg-white text-slate-900 rounded-2xl p-6 shadow-xl">
            <QRCodeSVG value={apkUrl} size={160} level="M" />
            <p className="text-xs font-bold mt-4 text-center">Scan to Download on Android</p>
            <p className="text-[11px] text-slate-500 mt-1 text-center">Opens direct APK download link</p>
          </div>
        </div>
      </div>
    </section>
  );
}
