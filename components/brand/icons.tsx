import type { SVGProps } from "react";
import { Bean, Egg, Milk, Nut, Wheat, type LucideProps } from "lucide-react";

import type { Allergen } from "@/lib/menu";
import { cn } from "@/lib/utils";

export function InstagramIcon({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("size-4", className)}
      {...props}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.4" cy="6.6" r="0.4" fill="currentColor" />
    </svg>
  );
}

export function PeanutIcon({ className, strokeWidth = 2, ...props }: LucideProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...(props as SVGProps<SVGSVGElement>)}
    >
      <path d="M12 2.8c-2.9 0-4.6 2.2-4.6 4.6 0 1.5.6 2.4.6 3.6s-1.7 2.3-1.7 4.7c0 3 2.6 5.5 5.7 5.5s5.7-2.5 5.7-5.5c0-2.4-1.7-3.5-1.7-4.7s.6-2.1.6-3.6c0-2.4-1.7-4.6-4.6-4.6Z" />
      <path d="M10.5 7.5h.01M13.5 9h.01M10.5 15h.01M13.5 16.5h.01" />
    </svg>
  );
}

const ALLERGEN_ICONS = {
  gluten: Wheat,
  leche: Milk,
  huevo: Egg,
  "frutos-secos": Nut,
  mani: PeanutIcon,
  soya: Bean,
} satisfies Record<Allergen, React.ComponentType<LucideProps>>;

export function AllergenIcon({ allergen, ...props }: LucideProps & { allergen: Allergen }) {
  const Icon = ALLERGEN_ICONS[allergen];
  return <Icon aria-hidden="true" {...props} />;
}

export function WhatsAppIcon({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={cn("size-4", className)} {...props}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.23 8.23 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.22-8.23 8.22Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.17.24-.64.8-.78.97-.15.16-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  );
}
