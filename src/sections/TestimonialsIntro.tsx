import { Quote, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

type Story = {
  id: string;
  name: string;
  lost: number;
  before?: number;
  after?: number;
  quote: string;
};

// Real client results, rebuilt from the original story cards.
// Photos live in public/images/clients/<id>-before.webp and <id>-after.webp
const testimonials: Story[] = [
  {
    id: "seema",
    name: "Seema",
    lost: 23,
    quote:
      "I got a personalized diet plan, home-based food options and simple guidance. I lost 23 kg and now feel healthier, happier and more confident.",
  },
  {
    id: "priya",
    name: "Priya",
    lost: 27,
    before: 97,
    after: 70,
    quote:
      "I got a personalized diet plan, home-based food options and simple guidance. I lost 27 kg in 3 months and now feel healthier, happier and more confident.",
  },
  {
    id: "adarsh",
    name: "Adarsh Pal",
    lost: 14,
    quote: "14 kg weight and 11 inches reduced.",
  },
  {
    id: "padma",
    name: "Padma",
    lost: 17,
    quote:
      "I got a personalized diet plan, home-based food options and simple guidance. I lost 17 kg and now feel healthier, happier and more confident.",
  },
  {
    id: "anita",
    name: "Anita",
    lost: 30,
    before: 95,
    after: 65,
    quote:
      "I got a personalized diet plan, home-based food options and simple guidance. I lost 30 kg and now feel healthier, happier and more confident.",
  },
];

export default function TestimonialsIntro() {
  const items = [...testimonials, ...testimonials];

  return (
    <section
      id="testimonials"
      className="relative isolate overflow-hidden bg-[#112D23] py-24 text-[#F8F6EF] sm:py-32 lg:py-36"
    >
      {/* Premium ambient lighting */}
      <div className="pointer-events-none absolute -left-40 top-10 -z-10 h-[500px] w-[500px] rounded-full bg-[#8DBD70]/[0.09] blur-[130px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-[500px] w-[500px] rounded-full bg-[#D4C19A]/[0.07] blur-[140px]" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_15%,rgba(0,0,0,0.15)_100%)]" />

      {/* Editorial header */}
      <div className="mx-auto max-w-[1450px] px-6 sm:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end"
        >
          <div>
            <div className="mb-8 flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D8D0B5]/30 text-[#D8D0B5]">
                <Sparkles size={15} strokeWidth={1.3} />
              </span>
              <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#D8D0B5] sm:text-xs sm:tracking-[0.38em]">
                The VITANLY Experience
              </span>
            </div>

            <h2 className="max-w-5xl text-[clamp(3rem,7.5vw,7.6rem)] font-light leading-[0.99] tracking-[-0.065em]">
              A healthier life,
              <br />
              <span className="font-serif italic font-normal text-[#D8D0B5]">
                one story at a time.
              </span>
            </h2>

            <p className="mt-7 max-w-lg text-sm leading-7 text-white/55 sm:mt-9 sm:text-base sm:leading-8">
              Meaningful change looks different for everyone. Explore
              personal journeys shaped by mindful choices and healthier
              everyday habits.
            </p>
          </div>

          <div className="hidden pb-2 lg:block">
            <div className="flex items-center gap-4 border-l border-[#D8D0B5]/30 pl-5">
              <span className="font-serif text-5xl italic text-[#D8D0B5]">
                05
              </span>
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-white/80">
                  Personal stories
                </p>
                <p className="mt-2 text-xs text-white/40">
                  Every journey is unique
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="mt-12 flex items-center gap-4 sm:mt-16">
          <span className="h-px w-12 bg-[#D8D0B5]/70 sm:w-20" />
          <span className="text-[9px] uppercase tracking-[0.32em] text-white/40 sm:text-[10px]">
            Stories of progress
          </span>
          <span className="h-px flex-1 bg-white/10" />
        </div>
      </div>

      {/* Seamless horizontal showcase */}
      <div className="testimonial-viewport group relative mt-10 sm:mt-14">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#112D23] via-[#112D23]/80 to-transparent sm:w-24 lg:w-36" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#112D23] via-[#112D23]/80 to-transparent sm:w-24 lg:w-36" />

        <div className="ed-luxury-track flex w-max items-stretch gap-5 px-5 sm:gap-7 sm:px-8 lg:gap-8">
          {items.map((item, index) => (
            <motion.article
              key={`${item.id}-${index}`}
              aria-hidden={index >= testimonials.length || undefined}
              whileHover={{ y: -7 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="group/card w-[265px] shrink-0 rounded-[25px] border border-[#D8D0B5]/15 bg-gradient-to-b from-white/[0.075] to-white/[0.025] p-2 shadow-[0_24px_70px_rgba(0,0,0,0.17)] transition-colors duration-500 hover:border-[#D8D0B5]/45 sm:w-[320px] sm:rounded-[30px] sm:p-2.5 lg:w-[355px]"
            >
              <div className="relative overflow-hidden rounded-[18px] bg-[#F7F4EC] p-2 sm:rounded-[22px] sm:p-2.5">
                <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
                  {(["before", "after"] as const).map((stage) => {
                    const kg = stage === "before" ? item.before : item.after;
                    return (
                      <figure
                        key={stage}
                        className="relative overflow-hidden rounded-[13px] bg-[#E6E0D0] sm:rounded-[16px]"
                      >
                        <img
                          src={`/images/clients/${item.id}-${stage}.webp`}
                          alt={`${item.name}, ${stage} the programme`}
                          loading={index < 3 ? "eager" : "lazy"}
                          draggable={false}
                          className="block aspect-[4/5] w-full object-cover object-top transition-transform duration-700 ease-out group-hover/card:scale-[1.03]"
                        />
                        <figcaption
                          className={`absolute bottom-1.5 sm:bottom-2 ${
                            stage === "before"
                              ? "left-1.5 bg-white/90 text-[#17352A] sm:left-2"
                              : "right-1.5 bg-[#17352A] text-[#F7F4EC] sm:right-2"
                          } whitespace-nowrap rounded-full px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.06em] shadow-sm sm:px-2.5 sm:text-[10px] sm:tracking-[0.14em]`}
                        >
                          {stage}
                          {kg ? ` · ${kg} kg` : ""}
                        </figcaption>
                      </figure>
                    );
                  })}
                </div>

                <span className="absolute left-1/2 top-[42%] flex h-[66px] w-[66px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border-[3px] border-[#F7F4EC] bg-gradient-to-br from-[#FFB02E] to-[#F47B12] text-[#2A1606] shadow-[0_10px_25px_rgba(0,0,0,0.25)] sm:h-[76px] sm:w-[76px]">
                  <span className="text-lg font-bold leading-none tracking-[-0.03em] sm:text-xl">
                    −{item.lost}
                  </span>
                  <span className="mt-0.5 text-[9px] font-bold uppercase tracking-[0.16em]">
                    kg
                  </span>
                </span>
              </div>

              <div className="px-2 pb-2 pt-4 sm:px-3 sm:pb-3 sm:pt-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="truncate text-base font-medium tracking-wide text-[#F8F6EF] sm:text-lg">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-[9px] uppercase tracking-[0.22em] text-[#D8D0B5]/80 sm:text-[10px]">
                      {item.lost} kg weight reduced
                    </p>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D8D0B5]/20 bg-[#D8D0B5]/[0.07] text-[#D8D0B5]">
                    <Quote size={15} strokeWidth={1.4} />
                  </span>
                </div>
                <p className="mt-4 text-[13px] leading-6 text-white/75 sm:text-sm">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Refined footer */}
      <div className="mx-auto mt-12 flex max-w-[1450px] flex-col gap-5 px-6 sm:mt-16 sm:px-10 md:flex-row md:items-center md:justify-between lg:px-16">
        <p className="max-w-md text-[11px] leading-6 text-white/40 sm:text-xs">
          Every journey is personal. Individual experiences and results may vary.
        </p>

        <div className="flex items-center gap-3">
          <span className="h-px w-7 bg-[#D8D0B5]/50" />
          <span className="text-[9px] uppercase tracking-[0.25em] text-[#D8D0B5]/75 sm:text-[10px] sm:tracking-[0.32em]">
            Life, Well Nourished.
          </span>
          <span className="h-px w-7 bg-[#D8D0B5]/50" />
        </div>
      </div>

      <style>{`
        .ed-luxury-track {
          animation: ed-luxury-marquee 52s linear infinite;
          will-change: transform;
        }

        .testimonial-viewport:hover .ed-luxury-track {
          animation-play-state: paused;
        }

        @keyframes ed-luxury-marquee {
          from { transform: translate3d(0, 0, 0); }
          to { transform: translate3d(-50%, 0, 0); }
        }

        @media (prefers-reduced-motion: reduce) {
          .ed-luxury-track {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
