import { Inter, Noto_Sans_Devanagari } from "next/font/google";

export const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const notoDevanagari = Noto_Sans_Devanagari({
  variable: "--font-noto-devanagari",
  subsets: ["devanagari", "latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});
