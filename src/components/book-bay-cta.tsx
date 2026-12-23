import { BrandCta, type BrandCtaVariant } from "@/components/brand-cta";
import { getBookingUrl } from "@/lib/booking";

export function BookBayCta({ variant = "primary" }: { variant?: BrandCtaVariant }) {
  return (
    <BrandCta href={getBookingUrl()} variant={variant}>
      Book a Bay
    </BrandCta>
  );
}
