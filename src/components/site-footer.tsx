import Link from "next/link";
import { site } from "@/lib/site";

export function SiteFooter() {
  const links = [
    { href: site.github, label: "GitHub" },
    site.linkedin && { href: site.linkedin, label: "LinkedIn" },
    site.email && { href: `mailto:${site.email}`, label: "Email" },
    { href: "/rss.xml", label: "RSS" },
  ].filter(Boolean) as { href: string; label: string }[];

  return (
    <footer className="mt-20 flex flex-wrap gap-x-5 gap-y-2 text-label-14 text-gray-900">
      {links.map((link) =>
        link.href.startsWith("/") ? (
          <Link key={link.label} href={link.href} className="hover:text-gray-1000">
            {link.label}
          </Link>
        ) : (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-1000"
          >
            {link.label}
          </a>
        ),
      )}
    </footer>
  );
}
