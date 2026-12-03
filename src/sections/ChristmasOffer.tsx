import { motion } from "framer-motion";
import { ArrowRight, Gift } from "lucide-react";
import Countdown from "../components/christmas/Countdown";
import Snowfall from "../components/christmas/Snowfall";
import {
  MAX_DISCOUNT,
  SALE_ENDS_LABEL,
  SALE_OFFERS,
  discountPercent,
  formatRupees,
  offerSource,
  openDietForm,
  savingRupees,
  useSaleActive,
} from "../lib/christmasSale";

export default function ChristmasOffer() {
  const active = useSaleActive();
  if (!active) return null;

  return (
    <section
      id="christmas-offer"
      aria-labelledby="christmas-offer-title"
      className="relative isolate scroll-mt-32 overflow-hidden bg-[#17352A] px-5 py-20 text-white sm:px-8 md:px-10 md:py-28 lg:px-14"
    >
      {/* Festive glow, ribbon stripes and snow */}
      <div className="absolute -left-40 -top-40 -z-10 h-[520px] w-[520px] rounded-full bg-[#B3261E]/35 blur-[130px]" />
      <div className="absolute -bottom-40 -right-32 -z-10 h-[480px] w-[480px] rounded-full bg-[#F2C46D]/15 blur-[130px]" />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-2 bg-[repeating-linear-gradient(135deg,#B3261E_0_14px,#FFF8EC_14px_28px)] opacity-90"
      />
      <Snowfall count={42} />

      <div className="relative mx-auto max-w-[1250px]">
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-[#B3261E] px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.2em] shadow-lg shadow-black/20">
              <Gift size={14} aria-hidden="true" />
              Christmas Sale · up to {MAX_DISCOUNT}% off
            </span>

            <h2
              id="christmas-offer-title"
              className="mt-6 text-[clamp(2.6rem,6.5vw,5.6rem)] font-light leading-[1] tracking-[-0.055em]"
            >
              Get fit this Christmas.
              <br />
              <span className="font-serif font-normal italic text-[#F2C46D]">
                Grab the offer now.
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-sm leading-7 text-white/70 sm:text-base sm:leading-8">
              Start the new year lighter, stronger and full of energy, with a
              diet plan made around your goals, your routine and the food you
              already love at home.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <Countdown />
          </motion.div>
        </div>

        <div className="mt-14 grid items-stretch gap-5 md:grid-cols-3">
          {SALE_OFFERS.map((offer, index) => (
            <motion.article
              key={offer.days}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative flex flex-col rounded-[28px] p-7 md:p-8 ${
                offer.popular
                  ? "bg-[#FFF8EC] text-[#17352A] shadow-[0_30px_80px_rgba(0,0,0,0.35)] md:-translate-y-3"
                  : "border border-white/15 bg-white/[0.06] text-white"
              }`}
            >
              {offer.popular && (
                <span className="absolute -top-3 left-7 rounded-full bg-[#B3261E] px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.16em] text-white shadow-md">
                  Most popular
                </span>
              )}

              <div className="flex items-center justify-between gap-3">
                <h3 className="text-xl font-medium tracking-[-0.03em]">
                  {offer.label}
                </h3>
                <span
                  className={`rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider ${
                    offer.popular
                      ? "bg-[#B3261E] text-white"
                      : "bg-[#F2C46D] text-[#17352A]"
                  }`}
                >
                  {discountPercent(offer)}% off
                </span>
              </div>

              <p
                className={`mt-6 flex flex-wrap gap-x-3 text-base ${
                  offer.popular ? "text-[#17352A]/50" : "text-white/55"
                }`}
              >
                <span className="sr-only">Was </span>
                <s>{formatRupees(offer.original)}</s>
                <s>{formatRupees(offer.regular)}</s>
              </p>
              <p className="mt-1 text-5xl font-semibold tracking-[-0.06em]">
                <span className="sr-only">Now </span>
                {formatRupees(offer.price)}
              </p>

              <p
                className={`mt-2 text-sm font-semibold ${
                  offer.popular ? "text-[#075B32]" : "text-[#CBE5BA]"
                }`}
              >
                You save {formatRupees(savingRupees(offer))}
              </p>

              <button
                type="button"
                onClick={() =>
                  openDietForm(
                    offerSource(offer),
                    `Christmas offer: ${offer.label} at ${formatRupees(offer.price)}`,
                  )
                }
                className={`group mt-8 flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-5 text-[11px] font-extrabold uppercase tracking-[0.14em] transition focus-visible:outline-2 focus-visible:outline-offset-3 ${
                  offer.popular
                    ? "bg-[#B3261E] text-white shadow-[0_12px_28px_rgba(179,38,30,0.35)] hover:bg-[#9A1F18] focus-visible:outline-[#B3261E]"
                    : "bg-white text-[#17352A] hover:bg-[#F2C46D] focus-visible:outline-white"
                }`}
              >
                Claim this offer
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </button>
            </motion.article>
          ))}
        </div>

        <p className="mt-10 text-center text-xs leading-6 text-white/55">
          Christmas prices valid till {SALE_ENDS_LABEL} IST. Every plan includes
          a personal dietitian, a personalised diet plan and a health assessment.
        </p>
      </div>
    </section>
  );
}
