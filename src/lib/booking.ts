import { WHOOSH_BOOKING_URL } from "@/lib/links";

/**
 * The single booking interface for the app. Screens ask for a booking URL and
 * never name a provider, so in-house booking can replace Whoosh here alone.
 */
export interface BookingProvider {
  readonly name: string;
  /** An approved external URL (see `links.ts`) or an in-app path such as `/book`. */
  getBookingUrl(): string;
}

export const whooshProvider: BookingProvider = {
  name: "Whoosh",
  getBookingUrl: () => WHOOSH_BOOKING_URL,
};

const activeProvider: BookingProvider = whooshProvider;

export function getBookingUrl(): string {
  return activeProvider.getBookingUrl();
}
