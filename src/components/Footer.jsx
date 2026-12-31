import { Mail, Phone } from "lucide-react";
import { APP_INFO } from "../config/appInfo";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 py-10 text-sm text-slate-500 dark:text-slate-400 bg-white dark:bg-slate-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <img src="/images/app-icon.png" alt={APP_INFO.name} className="w-6 h-6 rounded-md" />
          <p>© {new Date().getFullYear()} {APP_INFO.name}. All rights reserved.</p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-5">
          <a
            href={`mailto:${APP_INFO.contact.email}`}
            className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 hover:underline"
          >
            <Mail className="w-4 h-4" />
            {APP_INFO.contact.email}
          </a>
          <a
            href={`tel:${APP_INFO.contact.phones[0].replace(/\s+/g, "")}`}
            className="inline-flex items-center gap-1.5 hover:text-emerald-600 dark:hover:text-emerald-400 transition"
          >
            <Phone className="w-4 h-4" />
            {APP_INFO.contact.phones[0]}
          </a>
        </div>
      </div>
    </footer>
  );
}
