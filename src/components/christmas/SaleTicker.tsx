import { useEffect } from "react";
import { ArrowRight } from "lucide-react";
import {
  MAX_DISCOUNT,
  SALE_ENDS_LABEL,
  SALE_OFFERS,
  formatRupees,
  openOfferPopup,
  useSaleActive,
} from "../../lib/christmasSale";

const messages = [
  "🎄 Christmas Sale is live",
  `Up to ${MAX_DISCOUNT}% off every diet plan`,
  ...SALE_OFFERS.map(
    (offer) =>
      `${offer.label} at ${formatRupees(offer.price)} (was ${formatRupees(offer.original)})`,
  ),
  "Get fit this Christmas",
  `Offer ends ${SALE_ENDS_LABEL}`,
];

export default function SaleTicker() {
  const active = useSaleActive();

  // Push the header and page down by the bar's height while it is shown
  useEffect(() => {
    const root = document.documentElement;
    if (active) root.style.setProperty("--sale-bar-h", "40px");
    else root.style.removeProperty("--sale-bar-h");
    return () => {
      root.style.removeProperty("--sale-bar-h");
    };
  }, [active]);

  if (!active) return null;

  return (
    <div className="fixed inset-x-0 top-0 z-[110] flex h-10 items-stretch bg-gradient-to-r from-[#7F1717] via-[#B3261E] to-[#7F1717] text-[#FFF8EC] shadow-[0_6px_20px_rgba(127,23,23,0.25)]">
      <p className="sr-only">
        Christmas sale: up to {MAX_DISCOUNT}% off.{" "}
        {SALE_OFFERS.map(
          (offer) => `${offer.label} for ${formatRupees(offer.price)}`,
        ).join(", ")}
        . Offer ends {SALE_ENDS_LABEL}.
      </p>

      <div aria-hidden="true" className="vt-ticker relative min-w-0 flex-1 overflow-hidden">
        <div className="vt-ticker-track flex h-full w-max items-center">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {[...messages, ...messages].map((text, i) => (
                <span
                  key={i}
                  className="flex items-center whitespace-nowrap px-4 text-[12px] font-semibold tracking-[0.02em] sm:px-5 sm:text-[13px]"
                >
                  <span className="mr-4 text-[#F2C46D] sm:mr-5">✦</span>
                  {text}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={openOfferPopup}
        className="relative z-10 flex shrink-0 items-center gap-1.5 bg-[#FFF8EC] px-3 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#8E1B1B] transition-colors hover:bg-[#F2C46D] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#8E1B1B] sm:px-5 sm:text-[11px]"
      >
        Claim offer
        <ArrowRight size={14} aria-hidden="true" />
      </button>
    </div>
  );
}
