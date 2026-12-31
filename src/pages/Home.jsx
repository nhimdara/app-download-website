import { useState, useCallback } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import Screenshots from "../components/Screenshots";
import DownloadSection from "../components/DownloadSection";
import InstallGuide from "../components/InstallGuide";
import FAQ from "../components/FAQ";
import Footer from "../components/Footer";
import { useApkDownload } from "../hooks/useApkDownload";

export default function Home({ darkMode, toggleTheme }) {
  const [downloadCount, setDownloadCount] = useState(() => {
    const saved = localStorage.getItem("kalbe_dl_count");
    return saved ? parseInt(saved, 10) : 1428;
  });

  const handleDownloadTrack = useCallback(() => {
    setDownloadCount((prev) => {
      const next = prev + 1;
      localStorage.setItem("kalbe_dl_count", String(next));
      return next;
    });
  }, []);

  const downloadState = useApkDownload(handleDownloadTrack);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar darkMode={darkMode} toggleTheme={toggleTheme} />
      <main className="flex-1">
        <Hero downloadState={downloadState} />
        <Features />
        <Screenshots />
        <DownloadSection
          downloadCount={downloadCount}
          downloadState={downloadState}
        />
        <InstallGuide />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
