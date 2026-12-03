import { useEffect, useState } from "react";

/*
 * CHRISTMAS SALE SETTINGS
 * Everything about the sale lives here: prices, end time and wording.
 * The offer bar, pop-up, home section and plan cards all read from this file,
 * and they switch themselves off when SALE_ENDS_AT passes.
 */

// End of 25 December 2026, India time
export const SALE_ENDS_AT = new Date("2026-12-26T00:00:00+05:30");
export const SALE_ENDS_LABEL = "25 Dec, 11:59 PM";

export type SaleOffer = {
  /** Matches diet_packages.duration_days in Supabase */
  days: number;
  label: string;
  /** Original price in rupees (first price struck through) */
  original: number;
  /** Current regular price in rupees (second price struck through) */
  regular: number;
  /** Christmas price in rupees */
  price: number;
  popular?: boolean;
};

export const SALE_OFFERS: SaleOffer[] = [
  { days: 90, label: "3 Months", original: 12000, regular: 6000, price: 3999 },
  { days: 180, label: "6 Months", original: 18000, regular: 9000, price: 5999, popular: true },
  { days: 270, label: "9 Months", original: 24000, regular: 12000, price: 9999 },
];

/** Discount and saving measured from the original price */
export const discountPercent = (offer: SaleOffer) =>
  Math.round((1 - offer.price / offer.original) * 100);

export const savingRupees = (offer: SaleOffer) => offer.original - offer.price;

export const MAX_DISCOUNT = Math.max(...SALE_OFFERS.map(discountPercent));

export const formatRupees = (rupees: number) =>
  `₹${rupees.toLocaleString("en-IN")}`;

export const saleOfferFor = (durationDays: number) =>
  SALE_OFFERS.find((item) => item.days === durationDays);

/** Label sent to the enquiry sheet so you can see which offer a lead chose */
export const offerSource = (offer: SaleOffer) =>
  `Christmas offer: ${offer.label} at ${formatRupees(offer.price)}`;

function saleActiveNow() {
  // ?sale=ended previews the site as it will look after the sale
  if (
    typeof window !== "undefined" &&
    new URLSearchParams(window.location.search).get("sale") === "ended"
  ) {
    return false;
  }
  return Date.now() < SALE_ENDS_AT.getTime();
}

/** True while the sale runs; flips to false by itself when it ends */
export function useSaleActive() {
  const [active, setActive] = useState(saleActiveNow);

  useEffect(() => {
    if (!active) return;
    const remaining = SALE_ENDS_AT.getTime() - Date.now();
    // Browsers cannot time more than ~24.8 days ahead; checked again on reload
    if (remaining > 2_147_000_000) return;
    const timer = window.setTimeout(() => setActive(false), Math.max(0, remaining));
    return () => window.clearTimeout(timer);
  }, [active]);

  return active;
}

/** Live countdown to the end of the sale */
export function useCountdown() {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const left = Math.max(0, SALE_ENDS_AT.getTime() - now);
  return {
    days: Math.floor(left / 86_400_000),
    hours: Math.floor(left / 3_600_000) % 24,
    minutes: Math.floor(left / 60_000) % 60,
    seconds: Math.floor(left / 1000) % 60,
  };
}

/* Opening the offer pop-up and the diet plan form from anywhere */

export const OPEN_OFFER_EVENT = "vitanly:open-offer";
export const OPEN_FORM_EVENT = "vitanly:open-diet-form";

export const openOfferPopup = () =>
  window.dispatchEvent(new Event(OPEN_OFFER_EVENT));

export const openDietForm = (source?: string, badge?: string) =>
  window.dispatchEvent(
    new CustomEvent(OPEN_FORM_EVENT, { detail: { source, badge } }),
  );
