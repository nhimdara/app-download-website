import { useState, useRef, useCallback } from "react";
import { APP_INFO } from "../config/appInfo";

function triggerAnchorDownload(href, filename) {
  const link = document.createElement("a");
  link.href = href;
  link.download = filename;
  link.rel = "noopener";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function useApkDownload(onDownloadComplete) {
  const [downloading, setDownloading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [loadedMB, setLoadedMB] = useState("0.0");
  const [totalMB, setTotalMB] = useState("62.3");
  const [downloaded, setDownloaded] = useState(false);
  const abortRef = useRef(null);

  const startDownload = useCallback(async () => {
    if (downloading) return;

    setDownloading(true);
    setProgress(0);
    setLoadedMB("0.0");
    setDownloaded(false);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const response = await fetch(APP_INFO.apkPath, { signal: controller.signal });
      if (!response.ok || !response.body) {
        throw new Error(`HTTP ${response.status}`);
      }

      const contentLength = Number(response.headers.get("Content-Length")) || 65288014;
      setTotalMB((contentLength / (1024 * 1024)).toFixed(1));

      const reader = response.body.getReader();
      const chunks = [];
      let received = 0;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        chunks.push(value);
        received += value.length;
        setLoadedMB((received / (1024 * 1024)).toFixed(1));
        setProgress(Math.min(100, Math.round((received / contentLength) * 100)));
      }

      const blob = new Blob(chunks, {
        type: "application/vnd.android.package-archive",
      });
      const blobUrl = URL.createObjectURL(blob);
      triggerAnchorDownload(blobUrl, APP_INFO.downloadFilename);
      setTimeout(() => URL.revokeObjectURL(blobUrl), 10000);

      setProgress(100);
      setDownloaded(true);
      onDownloadComplete?.();
      setTimeout(() => setDownloaded(false), 7000);
    } catch (err) {
      if (err.name !== "AbortError") {
        // Fallback to native browser download
        triggerAnchorDownload(APP_INFO.apkPath, APP_INFO.downloadFilename);
        setDownloaded(true);
        onDownloadComplete?.();
        setTimeout(() => setDownloaded(false), 7000);
      }
    } finally {
      setDownloading(false);
      abortRef.current = null;
    }
  }, [downloading, onDownloadComplete]);

  return {
    downloading,
    progress,
    loadedMB,
    totalMB,
    downloaded,
    startDownload,
  };
}
