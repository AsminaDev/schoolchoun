// Mock data for development — replace with API calls once backend is ready

export type Category = {
  id: string;
  name: string;
  nameNe: string;
  slug: string;
  color: string;
  bgColor: string;
};

export type Article = {
  id: string;
  title: string;
  titleNe: string;
  slug: string;
  excerpt: string;
  excerptNe: string;
  category: Category;
  author: string;
  publishedAt: string;
  readTime: number;
  image: string;
  isBreaking?: boolean;
  isTrending?: boolean;
  isFeatured?: boolean;
  views: number;
};

export type Notice = {
  id: string;
  title: string;
  titleNe: string;
  type: "public" | "tender" | "emergency" | "government";
  publishedAt: string;
  expiresAt: string;
  priority: "high" | "medium" | "low";
  pdfUrl?: string;
};

export const CATEGORIES: Category[] = [
  { id: "1", name: "Politics", nameNe: "राजनीति", slug: "politics", color: "#e11d48", bgColor: "#fff1f2" },
  { id: "2", name: "Education", nameNe: "शिक्षा", slug: "education", color: "#2563eb", bgColor: "#eff6ff" },
  { id: "3", name: "Sports", nameNe: "खेलकुद", slug: "sports", color: "#16a34a", bgColor: "#f0fdf4" },
  { id: "4", name: "Technology", nameNe: "प्रविधि", slug: "technology", color: "#7c3aed", bgColor: "#faf5ff" },
  { id: "5", name: "Local News", nameNe: "स्थानीय", slug: "local-news", color: "#ea580c", bgColor: "#fff7ed" },
  { id: "6", name: "Health", nameNe: "स्वास्थ्य", slug: "health", color: "#0891b2", bgColor: "#ecfeff" },
  { id: "7", name: "Entertainment", nameNe: "मनोरञ्जन", slug: "entertainment", color: "#db2777", bgColor: "#fdf2f8" },
  { id: "8", name: "International", nameNe: "अन्तर्राष्ट्रिय", slug: "international", color: "#374151", bgColor: "#f9fafb" },
];

export const BREAKING_NEWS_NE = [
  "झापामा भीषण वर्षाले बाढी पहिरोको जोखिम, सतर्क रहन आग्रह",
  "नेपाल सरकारले नयाँ शिक्षा नीति ल्याउने घोषणा गर्यो",
  "विर्तामोडमा अन्तर्राष्ट्रिय व्यापार मेला शुरु हुँदै",
  "झापा जिल्ला अस्पतालले थप सेवा विस्तार गर्ने",
  "काठमाडौं-झापा द्रुतमार्गको निर्माण कार्य तीव्र गतिमा",
];

export const BREAKING_NEWS_EN = [
  "Heavy rain triggers flood and landslide risk in Jhapa, urge caution",
  "Nepal government announces new education policy",
  "International trade fair begins in Birtamod",
  "Jhapa district hospital to expand additional services",
  "Kathmandu-Jhapa expressway construction at rapid pace",
];

export const MOCK_ARTICLES: Article[] = [
  {
    id: "1",
    title: "Heavy Monsoon Rains Trigger Flood Warnings Across Jhapa",
    titleNe: "झापामा भीषण मनसुनी वर्षाले बाढीको चेतावनी, हजारौं प्रभावित",
    slug: "heavy-monsoon-rains-jhapa-flood-warning",
    excerpt: "The meteorological office has issued a red alert for Jhapa district as heavy rains continue to batter the region, causing rivers to overflow their banks.",
    excerptNe: "मौसम विज्ञान कार्यालयले झापा जिल्लाका लागि रातो सतर्कता जारी गरेको छ। भीषण वर्षाले धेरै नदीहरू थप्काएका छन्।",
    category: CATEGORIES[0],
    author: "रमेश थापा",
    publishedAt: "2026-06-03T10:30:00Z",
    readTime: 4,
    image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80",
    isBreaking: true,
    isFeatured: true,
    views: 12400,
  },
  {
    id: "2",
    title: "Nepal Government Announces New Education Policy for 2026",
    titleNe: "नेपाल सरकारले २०८३ को लागि नयाँ शिक्षा नीति घोषणा गर्यो",
    slug: "nepal-new-education-policy-2026",
    excerpt: "The Ministry of Education has unveiled a comprehensive new policy aimed at modernizing Nepal's education system with a focus on digital learning.",
    excerptNe: "शिक्षा मन्त्रालयले डिजिटल सिकाइमा जोड दिँदै नेपालको शिक्षा प्रणाली आधुनिकीकरण गर्न व्यापक नयाँ नीति जारी गरेको छ।",
    category: CATEGORIES[1],
    author: "सीता श्रेष्ठ",
    publishedAt: "2026-06-03T09:00:00Z",
    readTime: 5,
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80",
    isFeatured: true,
    isTrending: true,
    views: 8900,
  },
  {
    id: "3",
    title: "Jhapa District Football Team Wins National Championship",
    titleNe: "झापा जिल्ला फुटबल टोलीले राष्ट्रिय च्याम्पियनशिप जित्यो",
    slug: "jhapa-football-national-championship",
    excerpt: "The Jhapa district team claimed the national football title after a thrilling final match against Kathmandu in Pokhara stadium.",
    excerptNe: "झापा जिल्ला टोलीले पोखरा स्टेडियममा काठमाडौँ विरुद्ध रोमाञ्चक फाइनल खेल पछि राष्ट्रिय फुटबल उपाधि जित्यो।",
    category: CATEGORIES[2],
    author: "बिकास राई",
    publishedAt: "2026-06-03T08:00:00Z",
    readTime: 3,
    image: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=800&q=80",
    isTrending: true,
    views: 15200,
  },
  {
    id: "4",
    title: "New Tech Hub Inaugurated in Biratnagar to Boost Digital Economy",
    titleNe: "डिजिटल अर्थव्यवस्था बढाउन विराटनगरमा नयाँ प्रविधि केन्द्र उद्घाटन",
    slug: "tech-hub-biratnagar-digital-economy",
    excerpt: "The newly opened technology hub aims to create over 5,000 jobs and establish eastern Nepal as a digital innovation center.",
    excerptNe: "नयाँ प्रविधि केन्द्रले ५,००० भन्दा बढी रोजगारी सिर्जना गर्ने र पूर्वी नेपाललाई डिजिटल नवाचार केन्द्र बनाउने लक्ष्य राखेको छ।",
    category: CATEGORIES[3],
    author: "आकाश गुरुङ",
    publishedAt: "2026-06-02T14:00:00Z",
    readTime: 6,
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    views: 6700,
  },
  {
    id: "5",
    title: "Birtamod Municipality Launches Smart City Initiative",
    titleNe: "विर्तामोड नगरपालिकाले स्मार्ट सिटी पहल सुरु गर्यो",
    slug: "birtamod-smart-city-initiative",
    excerpt: "Birtamod municipality has partnered with technology companies to implement smart traffic management and digital public services.",
    excerptNe: "विर्तामोड नगरपालिकाले स्मार्ट ट्राफिक व्यवस्थापन र डिजिटल सार्वजनिक सेवाहरू लागू गर्न प्रविधि कम्पनीहरूसँग साझेदारी गरेको छ।",
    category: CATEGORIES[4],
    author: "प्रकाश लिम्बू",
    publishedAt: "2026-06-02T11:00:00Z",
    readTime: 4,
    image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&q=80",
    isTrending: true,
    views: 9300,
  },
  {
    id: "6",
    title: "Health Camp Provides Free Services to 2,000 Residents in Jhapa",
    titleNe: "झापामा स्वास्थ्य शिविरले २,००० बासिन्दालाई निःशुल्क सेवा प्रदान गर्यो",
    slug: "jhapa-health-camp-free-services",
    excerpt: "A week-long health camp organized by the district hospital provided free medical checkups, medicines and specialist consultations.",
    excerptNe: "जिल्ला अस्पतालले आयोजना गरेको एक सप्ताहको स्वास्थ्य शिविरले निःशुल्क स्वास्थ्य जाँच, औषधि र विशेषज्ञ परामर्श प्रदान गर्यो।",
    category: CATEGORIES[5],
    author: "मनिता देवकोटा",
    publishedAt: "2026-06-02T08:00:00Z",
    readTime: 3,
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80",
    views: 5400,
  },
  {
    id: "7",
    title: "Nepali Film 'Pahad' Wins Best Picture at South Asian Film Festival",
    titleNe: "नेपाली चलचित्र 'पहाड'ले दक्षिण एसियाली फिल्म महोत्सवमा उत्कृष्ट चित्रको पुरस्कार जित्यो",
    slug: "nepali-film-pahad-south-asian-festival",
    excerpt: "The Nepali film 'Pahad' has won the Best Picture award at the prestigious South Asian Film Festival held in Mumbai this year.",
    excerptNe: "नेपाली चलचित्र 'पहाड'ले यस वर्ष मुम्बईमा आयोजित प्रतिष्ठित दक्षिण एसियाली फिल्म महोत्सवमा उत्कृष्ट चित्रको पुरस्कार जितेको छ।",
    category: CATEGORIES[6],
    author: "सुनिता राउत",
    publishedAt: "2026-06-01T16:00:00Z",
    readTime: 3,
    image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&q=80",
    views: 11800,
  },
  {
    id: "8",
    title: "India-Nepal Trade Volume Reaches Record High in 2026",
    titleNe: "भारत-नेपाल व्यापारको परिमाण २०२६ मा रेकर्ड उच्च पुग्यो",
    slug: "india-nepal-trade-record-2026",
    excerpt: "Bilateral trade between India and Nepal has reached a record $10 billion this fiscal year, driven by increased exports of agricultural products.",
    excerptNe: "यस आर्थिक वर्षमा भारत र नेपाल बीचको द्विपक्षीय व्यापार रेकर्ड १ खर्ब पुगेको छ, जसमा कृषि उत्पादनको निर्यात बढेको कारण हो।",
    category: CATEGORIES[7],
    author: "राजेन्द्र पोखरेल",
    publishedAt: "2026-06-01T12:00:00Z",
    readTime: 5,
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&q=80",
    views: 7200,
  },
];

export const MOCK_NOTICES: Notice[] = [
  {
    id: "1",
    title: "Public Notice: Birtamod Water Supply Project Tender",
    titleNe: "सार्वजनिक सूचना: विर्तामोड खानेपानी आयोजना टेन्डर",
    type: "tender",
    publishedAt: "2026-06-01T00:00:00Z",
    expiresAt: "2026-06-30T00:00:00Z",
    priority: "high",
    pdfUrl: "#",
  },
  {
    id: "2",
    title: "Emergency Alert: Flood Warning for Eastern Districts",
    titleNe: "आपतकालीन सतर्कता: पूर्वी जिल्लाहरूको लागि बाढी चेतावनी",
    type: "emergency",
    publishedAt: "2026-06-03T06:00:00Z",
    expiresAt: "2026-06-05T00:00:00Z",
    priority: "high",
  },
  {
    id: "3",
    title: "Notice: Jhapa District Hospital Recruitment 2026",
    titleNe: "सूचना: झापा जिल्ला अस्पताल भर्ना २०८३",
    type: "government",
    publishedAt: "2026-05-28T00:00:00Z",
    expiresAt: "2026-06-20T00:00:00Z",
    priority: "medium",
    pdfUrl: "#",
  },
  {
    id: "4",
    title: "Public Notice: Mechi Municipality Budget Hearing",
    titleNe: "सार्वजनिक सूचना: मेची नगरपालिका बजेट सुनुवाई",
    type: "public",
    publishedAt: "2026-05-30T00:00:00Z",
    expiresAt: "2026-06-15T00:00:00Z",
    priority: "medium",
  },
];

export function formatRelativeTime(dateStr: string): string {
  const now = new Date();
  const date = new Date(dateStr);
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 1) return "भर्खर (Just now)";
  if (diffMins < 60) return `${diffMins} मिनेट अघि`;
  if (diffHours < 24) return `${diffHours} घण्टा अघि`;
  if (diffDays === 1) return "हिजो";
  if (diffDays < 7) return `${diffDays} दिन अघि`;
  return date.toLocaleDateString("ne-NP");
}

export function formatViews(views: number): string {
  if (views >= 1000) return `${(views / 1000).toFixed(1)}K`;
  return views.toString();
}

export type Ad = {
  id: string;
  title: string;
  imageUrl: string;
  targetUrl: string;
  placement: string;
  startDate: string;
  endDate: string;
  isActive: boolean;
  views: number;
  clicks: number;
};

export const MOCK_ADS: Ad[] = [
  {
    id: "ad-1",
    title: "Gauradaha Municipality - Header Banner",
    imageUrl: "/ads/gauradaha-header.svg",
    targetUrl: "#",
    placement: "HEADER",
    startDate: "",
    endDate: "",
    isActive: true,
    views: 0,
    clicks: 0,
  },
  {
    id: "ad-2",
    title: "Local Business Ad - Sidebar",
    imageUrl: "/ads/sidebar-placeholder.svg",
    targetUrl: "#",
    placement: "SIDEBAR",
    startDate: "",
    endDate: "",
    isActive: true,
    views: 0,
    clicks: 0,
  },
];
