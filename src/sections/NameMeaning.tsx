import { motion } from "framer-motion";

const parts = [
  {
    letters: "VITA",
    label: "Life",
    text: "Latin for life. Everything we do starts with how you want to live and feel.",
  },
  {
    letters: "N",
    label: "Nutrition",
    text: "The centre of our name and our work: real, balanced food chosen around you.",
  },
  {
    letters: "LY",
    label: "Every day",
    text: "The ending that turns a word into a way of doing things. Good nutrition as a way of living.",
  },
];

export default function NameMeaning() {
  return (
    <section
      id="our-name"
      className="relative overflow-hidden bg-[#17352A] px-6 py-24 text-[#F7F4EC] md:px-10 md:py-32 lg:px-14"
    >
      <div className="pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full bg-[#8DBD70]/10 blur-[110px]" />

      <div className="relative mx-auto max-w-[1250px]">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <p className="text-[13px] font-semibold uppercase tracking-[0.28em] text-[#B8D9A6]">
            Why the name VITANLY
          </p>
          <h2 className="mt-6 text-4xl font-light leading-[1.1] tracking-[-0.045em] md:text-6xl">
            A name that means
            <br />
            <span className="font-normal italic text-[#CBE5BA]">
              life, well nourished.
            </span>
          </h2>
        </motion.div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {parts.map((part, index) => (
            <motion.article
              key={part.letters}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: index * 0.12 }}
              className="rounded-[28px] border border-white/10 bg-white/[0.05] p-8 transition-colors duration-300 hover:border-[#B8D9A6]/40 hover:bg-white/[0.08] md:p-9"
            >
              <p className="text-6xl font-semibold tracking-[0.02em] text-[#CBE5BA]">
                {part.letters}
              </p>
              <h3 className="mt-6 text-xl font-medium">{part.label}</h3>
              <p className="mt-3 text-sm leading-7 text-white/70">
                {part.text}
              </p>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="mt-5 grid items-center gap-8 rounded-[28px] bg-[#F7F4EC] p-8 text-[#17352A] sm:grid-cols-[auto_1fr] md:gap-12 md:p-10"
        >
          <img
            src="/logo/vitanly-mark.svg"
            alt=""
            className="h-32 w-auto md:h-40"
          />
          <div>
            <h3 className="text-xl font-medium md:text-2xl">
              The meaning behind our symbol
            </h3>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-[#17352A]/75 md:text-base md:leading-8">
              Two leaves form the V of VITANLY and the raised arms of a person
              full of life. One leaf grows taller, for steady progress. The
              orange circle is the sun, for energy, and you, at the centre of
              every plan.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
