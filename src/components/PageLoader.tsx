import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";

export default function PageLoader() {
  const reduceMotion = useReducedMotion();
  const [done, setDone] = useState(false);

  if (done) return null;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{
        duration: 0.6,
        delay: reduceMotion ? 0.6 : 1.9,
        ease: [0.76, 0, 0.24, 1],
      }}
      onAnimationComplete={() => setDone(true)}
      className="pointer-events-none fixed inset-0 z-[9999] flex items-center justify-center bg-[#F7F4EC] px-6"
    >
      <div className="flex flex-col items-center text-center">
        <motion.img
          src="/logo/vitanly-logo.svg"
          alt="VITANLY"
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="h-28 w-auto object-contain md:h-36"
        />

        <motion.div
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 80, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.25, ease: "easeOut" }}
          className="mt-7 h-px bg-[#075B32]"
        />

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-6 font-serif text-2xl italic text-[#17352A] md:text-3xl"
        >
          Life, Well Nourished.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-8 text-[10px] font-medium uppercase tracking-[0.24em] text-[#17352A]/65"
        >
          A QuintaDev Venture
        </motion.p>
      </div>
    </motion.div>
  );
}
