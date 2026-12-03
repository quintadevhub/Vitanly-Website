import { SALE_ENDS_LABEL, useCountdown } from "../../lib/christmasSale";

export default function Countdown({ compact = false }: { compact?: boolean }) {
  const { days, hours, minutes, seconds } = useCountdown();
  const units = [
    ["Days", days],
    ["Hrs", hours],
    ["Min", minutes],
    ["Sec", seconds],
  ] as const;

  return (
    <div>
      <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#F2C46D]">
        Offer ends in
      </p>
      <div
        className={`mt-2.5 flex ${compact ? "gap-1.5" : "gap-2 sm:gap-3"}`}
        role="timer"
        aria-label={`Offer ends ${SALE_ENDS_LABEL}: ${days} days, ${hours} hours, ${minutes} minutes left`}
      >
        {units.map(([label, value]) => (
          <div
            key={label}
            aria-hidden="true"
            className={`flex flex-col items-center rounded-xl border border-white/15 bg-white/[0.08] ${
              compact ? "min-w-[50px] px-2 py-1.5" : "min-w-[62px] px-3 py-2.5 sm:min-w-[72px]"
            }`}
          >
            <span
              className={`font-semibold tabular-nums leading-none text-white ${
                compact ? "text-xl" : "text-2xl sm:text-3xl"
              }`}
            >
              {String(value).padStart(2, "0")}
            </span>
            <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-white/60">
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
