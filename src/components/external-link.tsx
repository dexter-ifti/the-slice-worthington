import type { AnchorHTMLAttributes, ReactNode } from "react";
import { handleExternalClick } from "@/lib/external-navigation";
import { getAllowedExternalUrl } from "@/lib/links";

interface ExternalLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
  href: string;
}

/** Opens an approved site in a new tab, or in the in-app browser on native. */
export function ExternalLink({ children, href, onClick, ...props }: ExternalLinkProps) {
  const externalUrl = getAllowedExternalUrl(href)?.href;

  return (
    <a
      {...props}
      href={href}
      target={externalUrl && "_blank"}
      rel={externalUrl && "noopener noreferrer"}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented && externalUrl) handleExternalClick(event, externalUrl);
      }}
    >
      {children}
    </a>
  );
}
