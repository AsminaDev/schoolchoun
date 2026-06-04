"use client";

import { usePathname, useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { BannerAd } from "./BannerAd";

interface AdBackButtonProps {
  slot?: string;
}

export default function AdBackButton({ slot }: AdBackButtonProps) {
  const pathname = usePathname();
  const router = useRouter();

  if (pathname === "/") return <BannerAd slot={slot} />;

  return (
    <div>
      <button
        onClick={() => router.back()}
        className="flex h-9 w-9 items-center justify-center rounded-md text-white shadow-md mb-2"
        style={{ backgroundColor: "#dc2626", border: "1px solid #b91c1c" }}
        aria-label="Go back"
      >
        <ArrowLeft className="h-[18px] w-[18px]" />
      </button>
      <BannerAd slot={slot} />
    </div>
  );
}
