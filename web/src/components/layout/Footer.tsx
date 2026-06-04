"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import {
  Rss,
  Send,
  Share2,
  ExternalLink,
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

export default function Footer() {
  const { lang } = useLanguage();
  return (
    <footer className="w-full bg-slate-900 text-slate-200 border-t border-slate-800">
      {/* Top Footer Section */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand Block */}
        <div className="space-y-6">
          <Link href="/" className="flex items-center">
            <img
              src="/logo.png"
              alt="Schoolchoun"
              className="h-16 sm:h-20 w-auto"
            />
          </Link>
          <p className="text-sm text-slate-400 leading-relaxed font-nepali">
            {lang === "ne"
              ? "स्कूलचौन झापा डिजिटल मिडिया र सार्वजनिक सूचना साझा गर्ने आधुनिक साझा प्लेटफर्म हो। हामी निष्पक्ष र सटिक समाचार प्रवाह गर्दछौं।"
              : "Schoolchoun Jhapa is a modern platform for sharing digital media and public notices. We deliver fair and accurate news."}
          </p>
          <div className="flex gap-4">
            <a href="#" className="p-2.5 rounded-full bg-slate-800 hover:bg-rose-600 hover:text-white transition-colors duration-200 text-slate-400" aria-label="Facebook Page">
              <Share2 className="h-4 w-4" />
            </a>
            <a href="#" className="p-2.5 rounded-full bg-slate-800 hover:bg-rose-600 hover:text-white transition-colors duration-200 text-slate-400" aria-label="Twitter / X">
              <ExternalLink className="h-4 w-4" />
            </a>
            <a href="#" className="p-2.5 rounded-full bg-slate-800 hover:bg-rose-600 hover:text-white transition-colors duration-200 text-slate-400" aria-label="YouTube Channel">
              <Rss className="h-4 w-4" />
            </a>
            <a href="#" className="p-2.5 rounded-full bg-slate-800 hover:bg-rose-600 hover:text-white transition-colors duration-200 text-slate-400" aria-label="Telegram">
              <Send className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Links Category */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-6 font-sans">
            विधा (Categories)
          </h3>
          <ul className="space-y-3 text-sm font-nepali">
            <li>
              <Link href="/category/politics" className="hover:text-rose-500 hover:underline transition-colors flex items-center justify-between">
                <span>राजनीति (Politics)</span>
                <ArrowUpRight className="h-3 w-3 text-slate-500" />
              </Link>
            </li>
            <li>
              <Link href="/category/education" className="hover:text-rose-500 hover:underline transition-colors flex items-center justify-between">
                <span>शिक्षा (Education)</span>
                <ArrowUpRight className="h-3 w-3 text-slate-500" />
              </Link>
            </li>
            <li>
              <Link href="/category/sports" className="hover:text-rose-500 hover:underline transition-colors flex items-center justify-between">
                <span>खेलकुद (Sports)</span>
                <ArrowUpRight className="h-3 w-3 text-slate-500" />
              </Link>
            </li>
            <li>
              <Link href="/category/technology" className="hover:text-rose-500 hover:underline transition-colors flex items-center justify-between">
                <span>सूचना-प्रविधि (Tech)</span>
                <ArrowUpRight className="h-3 w-3 text-slate-500" />
              </Link>
            </li>
            <li>
              <Link href="/category/local-news" className="hover:text-rose-500 hover:underline transition-colors flex items-center justify-between">
                <span>झापा विशेष (Local)</span>
                <ArrowUpRight className="h-3 w-3 text-slate-500" />
              </Link>
            </li>
          </ul>
        </div>

        {/* Links Information */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-6 font-sans">
            सूचना र सेवा (Information)
          </h3>
          <ul className="space-y-3 text-sm font-nepali">
            <li>
              <Link href="/notices" className="hover:text-rose-500 hover:underline transition-colors flex items-center justify-between font-semibold text-rose-400">
                <span>सार्वजनिक सूचना (Notices)</span>
                <ArrowUpRight className="h-3 w-3" />
              </Link>
            </li>
            <li>
              <Link href="/events" className="hover:text-rose-500 hover:underline transition-colors flex items-center justify-between">
                <span>कार्यक्रमहरू (Events)</span>
                <ArrowUpRight className="h-3 w-3 text-slate-500" />
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-rose-500 hover:underline transition-colors flex items-center justify-between">
                <span>हाम्रो बारेमा (About Us)</span>
                <ArrowUpRight className="h-3 w-3 text-slate-500" />
              </Link>
            </li>
            <li>
              <Link href="/advertise" className="hover:text-rose-500 hover:underline transition-colors flex items-center justify-between">
                <span>विज्ञापन दर्ता (Advertise)</span>
                <ArrowUpRight className="h-3 w-3 text-slate-500" />
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-rose-500 hover:underline transition-colors flex items-center justify-between">
                <span>सम्पर्क (Contact)</span>
                <ArrowUpRight className="h-3 w-3 text-slate-500" />
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info Block */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-6 font-sans">
            सम्पर्क विवरण (Contact)
          </h3>
          <ul className="space-y-4 text-sm font-nepali">
            <li className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-rose-500 shrink-0 mt-0.5" />
              <span>                {lang === "ne"
                  ? "विर्तामोड नगरपालिका, झापा, कोशी प्रदेश, नेपाल"
                  : "Gauradaha Municipality, Jhapa, Koshi Province, Nepal"}
              </span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-rose-500 shrink-0" />
              <span>                {lang === "ne"
                  ? "+९७७ २३-५४०१२३, ९८XXXXXXXX"
                  : "+977 23-540123, 98XXXXXXXX"}
              </span>
            </li>
            <li className="flex items-center gap-3 font-sans">
              <Mail className="h-5 w-5 text-rose-500 shrink-0" />
              <span>info@schoolchoun.com</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Footer Section */}
      <div className="border-t border-slate-800 bg-slate-950/80">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-medium">
          <p className="font-nepali">
            © {new Date().getFullYear()} स्कूलचौन झापा. सर्वाधिकार सुरक्षित।
          </p>
          <div className="flex gap-6 font-nepali">
            <Link href="/privacy" className="hover:text-rose-500 transition-colors">
              गोपनीयता नीति (Privacy Policy)
            </Link>
            <Link href="/terms" className="hover:text-rose-500 transition-colors">
              सर्तहरू (Terms & Conditions)
            </Link>
            <Link href="/sitemap.xml" className="hover:text-rose-500 transition-colors font-sans">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
