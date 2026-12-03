import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Gift, X } from "lucide-react";
import Countdown from "./Countdown";
import Snowfall from "./Snowfall";
import {
  MAX_DISCOUNT,
  OPEN_OFFER_EVENT,
  SALE_ENDS_LABEL,
  SALE_OFFERS,
  discountPercent,
  formatRupees,
  offerSource,
  openDietForm,
  savingRupees,
  useSaleActive,
} from "../../lib/christmasSale";

const AUTO_OPEN_DELAY = 2600; // just after the splash screen

const perks = [
  "Personal dietitian & tailored diet plan",
  "Home-food based: no supplements, no crash diets",
  "Regular consultations & daily support",
];

export default function OfferPopup() {
  const active = useSaleActive();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [choice, setChoice] = useState(
    Math.max(0, SALE_OFFERS.findIndex((offer) => offer.popular)),
  );
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  // Open every time the home page loads (refresh included), after the splash
  useEffect(() => {
    if (!active || pathname !== "/") return;
    const timer = window.setTimeout(() => {
      // Don't cover the menu or the diet form if the visitor opened one
      if (document.body.style.overflow === "hidden") return;
      setOpen(true);
    }, AUTO_OPEN_DELAY);
    return () => window.clearTimeout(timer);
  }, [active, pathname]);

  // The "Claim offer" buttons elsewhere on the site open it too
  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener(OPEN_OFFER_EVENT, show);
    return () => window.removeEventListener(OPEN_OFFER_EVENT, show);
  }, []);

  // Lock the page, move focus in, Escape closes, Tab stays inside
  useEffect(() => {
    if (!open) return;
    returnFocus.current = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 50);

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
      if (event.key !== "Tab" || !dialogRef.current) return;
      const items = dialogRef.current.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
      );
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      returnFocus.current?.focus?.();
    };
  }, [open]);

  if (!active) return null;

  const selected = SALE_OFFERS[choice];

  const claim = () => {
    setOpen(false);
    // Let the pop-up close before the form opens
    window.setTimeout(
      () =>
        openDietForm(
          offerSource(selected),
          `Christmas offer: ${selected.label} at ${formatRupees(selected.price)}`,
        ),
      250,
    );
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[200] flex items-end justify-center sm:items-center sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-[#0B1F17]/65 backdrop-blur-[3px]"
          />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="xmas-offer-title"
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{
              opacity: 0,
              y: 24,
              scale: 0.98,
              transition: { duration: 0.2, ease: "easeIn" },
            }}
            transition={{ type: "spring", damping: 26, stiffness: 260 }}
            className="relative grid max-h-[92dvh] w-full max-w-[900px] overflow-y-auto overscroll-contain rounded-t-[28px] bg-[#FFFDF8] shadow-[0_40px_120px_rgba(0,0,0,0.35)] sm:rounded-[28px] md:grid-cols-[0.95fr_1.05fr] md:overflow-hidden"
          >
            <button
              ref={closeRef}
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close offer"
              className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#17352A] shadow-md transition hover:rotate-90 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B3261E]"
            >
              <X size={18} />
            </button>

            {/* Festive side */}
            <div className="relative isolate overflow-hidden bg-[#17352A] px-6 pb-7 pt-8 text-white sm:px-8 md:px-9 md:py-10">
              <div className="absolute -left-20 -top-24 -z-10 h-64 w-64 rounded-full bg-[#B3261E]/45 blur-[80px]" />
              <div className="absolute -bottom-24 -right-16 -z-10 h-60 w-60 rounded-full bg-[#F2C46D]/20 blur-[80px]" />
              <Snowfall count={28} />

              <span className="relative inline-flex items-center gap-2 rounded-full bg-[#B3261E] px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.18em] text-white shadow-lg shadow-black/20">
                <Gift size={13} aria-hidden="true" />
                Christmas Sale · up to {MAX_DISCOUNT}% off
              </span>

              <h2
                id="xmas-offer-title"
                className="relative mt-5 text-[2.35rem] font-light leading-[1.02] tracking-[-0.05em] sm:text-5xl"
              >
                Get fit this
                <br />
                <span className="font-serif font-normal italic text-[#F2C46D]">
                  Christmas.
                </span>
              </h2>

              <p className="relative mt-4 max-w-sm text-sm leading-6 text-white/75">
                Unwrap a healthier, lighter you before the new year. Personalised
                diet plans at special Christmas prices.
              </p>

              <ul className="relative mt-5 hidden space-y-2 sm:block">
                {perks.map((perk) => (
                  <li key={perk} className="flex items-start gap-2.5 text-[13px] text-white/85">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#A5D04A] text-[#17352A]">
                      <Check size={11} strokeWidth={3} aria-hidden="true" />
                    </span>
                    {perk}
                  </li>
                ))}
              </ul>

              <div className="relative mt-6">
                <Countdown compact />
              </div>
            </div>

            {/* Plans side */}
            <div className="px-5 pb-6 pt-6 sm:px-8 md:px-9 md:py-10">
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#B3261E]">
                Choose your Christmas plan
              </p>

              <div role="radiogroup" aria-label="Christmas plans" className="mt-4 space-y-3">
                {SALE_OFFERS.map((offer, index) => {
                  const isSelected = index === choice;
                  return (
                    <button
                      key={offer.days}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => setChoice(index)}
                      className={`relative flex w-full items-center gap-4 rounded-2xl border-2 px-4 py-3.5 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B3261E] ${
                        isSelected
                          ? "border-[#B3261E] bg-[#FFF3EE] shadow-[0_10px_30px_rgba(179,38,30,0.12)]"
                          : "border-[#17352A]/10 bg-white hover:border-[#17352A]/30"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                          isSelected ? "border-[#B3261E] bg-[#B3261E]" : "border-[#17352A]/25"
                        }`}
                      >
                        {isSelected && <span className="h-2 w-2 rounded-full bg-white" />}
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                          <span className="text-base font-semibold text-[#17352A]">
                            {offer.label}
                          </span>
                          {offer.popular && (
                            <span className="rounded-full bg-[#17352A] px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.12em] text-[#CBE5BA]">
                              Most popular
                            </span>
                          )}
                        </span>
                        <span className="mt-0.5 block text-xs font-semibold text-[#075B32]">
                          Save {formatRupees(savingRupees(offer))} · {discountPercent(offer)}% off
                        </span>
                      </span>

                      <span className="text-right">
                        <span className="block whitespace-nowrap text-xs text-[#17352A]/55">
                          <span className="sr-only">Was </span>
                          <s>{formatRupees(offer.original)}</s>{" "}
                          <s>{formatRupees(offer.regular)}</s>
                        </span>
                        <span className="block text-2xl font-semibold tracking-[-0.04em] text-[#17352A]">
                          {formatRupees(offer.price)}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={claim}
                className="group mt-5 flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#B3261E] to-[#D4452B] px-6 text-[12px] font-extrabold uppercase tracking-[0.14em] text-white shadow-[0_14px_30px_rgba(179,38,30,0.35)] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#17352A]"
              >
                Grab the offer now · {formatRupees(selected.price)}
                <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => setOpen(false)}
                className="mx-auto mt-3 block rounded px-2 py-1 text-xs font-semibold text-[#17352A]/55 underline-offset-4 hover:text-[#17352A] hover:underline"
              >
                Maybe later
              </button>

              <p className="mt-3 text-center text-[11px] leading-5 text-[#17352A]/55">
                Offer valid till {SALE_ENDS_LABEL} IST. Includes everything in
                the plan. Fill in a short form and our team will get in touch.
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
