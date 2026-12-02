import React from "react";
import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa6";

interface SocialItem {
  name: string;
  href?: string;
  icon: React.ReactNode;
}

const SOCIAL_ITEMS: SocialItem[] = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/carla.b.wilson",
    icon: <FaFacebookF className="h-4 w-4" aria-hidden="true" />,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/fisherdancer1933/",
    icon: <FaInstagram className="h-4 w-4" aria-hidden="true" />,
  },
  {
    name: "TikTok",
    href: "https://www.tiktok.com/@fisherdaner",
    icon: <FaTiktok className="h-4 w-4" aria-hidden="true" />,
  },
];

export function SocialLinks({
  variant = "hero",
}: {
  variant?: "hero" | "footer";
}) {
  return (
    <div
      aria-label="Social media profiles"
      className="flex items-center gap-3"
    >
      {variant === "hero" && (
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A6A39B]">
          Connect
        </span>
      )}
      <div className="flex items-center gap-2.5">
        {SOCIAL_ITEMS.map((item) => {
          const baseClasses =
            "inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F5F2EB]/14 bg-[#101014] text-[#DFBE6F] transition-all duration-200 hover:border-[#C9A44C] hover:bg-[#C9A44C] hover:text-[#08080A] hover:scale-[1.04] active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A44C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08080A]";

          if (item.href) {
            return (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${item.name} profile`}
                title={item.name}
                data-agent={`social-${variant}-${item.name.toLowerCase()}`}
                className={baseClasses}
              >
                {item.icon}
              </a>
            );
          }

          return (
            <span
              key={item.name}
              role="img"
              aria-label={`${item.name} (link coming soon)`}
              title={`${item.name} coming soon`}
              data-agent={`social-${variant}-${item.name.toLowerCase()}`}
              className="inline-flex h-10 w-10 cursor-default items-center justify-center rounded-full border border-[#F5F2EB]/12 bg-[#101014]/80 text-[#A6A39B] transition-colors duration-200 hover:border-[#C9A44C]/40 hover:text-[#DFBE6F]"
            >
              {item.icon}
            </span>
          );
        })}
      </div>
    </div>
  );
}
