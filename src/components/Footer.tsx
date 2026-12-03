import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import {
  FACEBOOK_URL,
  FacebookIcon,
  INSTAGRAM_URL,
  InstagramIcon,
  WHATSAPP_URL,
  WhatsAppIcon,
} from "./SocialIcons";

const socials = [
  { label: "Instagram", href: INSTAGRAM_URL, Icon: InstagramIcon },
  { label: "Facebook", href: FACEBOOK_URL, Icon: FacebookIcon },
  { label: "WhatsApp", href: WHATSAPP_URL, Icon: WhatsAppIcon },
];

const columns = [
  {
    title: "Programs",
    links: [
      { label: "All plans", to: "/programs" },
      { label: "Weight loss", to: "/weight-loss" },
      { label: "Weight gain", to: "/weight-gain" },
      { label: "Healthy lifestyle", to: "/healthy-lifestyle" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "About", to: "/about" },
      { label: "Our philosophy", to: "/philosophy" },
      { label: "How it works", to: "/how-it-works" },
      { label: "Nutrition guides", to: "/guides" },
      { label: "Resources", to: "/resources" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Contact", to: "/contact" },
      { label: "FAQ", to: "/faq" },
      { label: "Privacy policy", to: "/privacy-policy" },
      { label: "Terms & conditions", to: "/terms" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#102A20] px-6 pb-8 pt-16 text-white md:px-10 lg:px-14">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr] lg:gap-20">
          <div>
            <Link to="/" aria-label="VITANLY Home" className="inline-block">
              <img
                src="/logo/vitanly-logo-white.svg"
                alt="VITANLY"
                className="h-24 w-auto"
              />
            </Link>
            <p className="mt-6 font-serif text-xl italic text-[#CBE5BA]">
              Life, Well Nourished.
            </p>
            <p className="mt-4 max-w-sm text-sm leading-7 text-white/70">
              Making personalised nutrition and healthier living accessible
              through science, care and technology.
            </p>
            <a
              href="mailto:info@vitanly.in"
              className="mt-4 inline-block text-sm text-white/70 transition-colors hover:text-white"
            >
              info@vitanly.in
            </a>

            <ul aria-label="Follow VITANLY" className="mt-6 flex gap-3">
              {socials.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`VITANLY on ${label} (opens in a new tab)`}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white/80 transition hover:border-[#CBE5BA] hover:bg-[#CBE5BA] hover:text-[#102A20]"
                  >
                    <Icon size={19} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-10 sm:grid-cols-3"
          >
            {columns.map((column) => (
              <div key={column.title}>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B8D9A6]">
                  {column.title}
                </p>
                <ul className="mt-5 space-y-3">
                  {column.links.map((link) => (
                    <li key={link.to}>
                      <Link
                        to={link.to}
                        className="text-sm text-white/70 transition-colors hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* Parent company endorsement */}
        <div className="mt-14 flex flex-col gap-6 border-t border-white/15 pt-8 md:flex-row md:items-center md:justify-between">
          <a
            href="https://quintadev.in"
            target="_blank"
            rel="noreferrer"
            className="group flex w-fit items-center gap-4"
          >
            <img
              src="/logo/quintadev-mark.png"
              alt=""
              className="h-11 w-auto"
            />
            <span>
              <span className="block text-[10px] uppercase tracking-[0.2em] text-white/60">
                Parent company
              </span>
              <span className="mt-1 flex items-center gap-1.5 text-base font-semibold text-white">
                A QuintaDev Venture
                <ArrowUpRight
                  size={15}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </span>
            </span>
          </a>

          <p className="text-xs leading-6 text-white/60 md:text-right">
            © {new Date().getFullYear()} VITANLY, a QuintaDev venture. All
            rights reserved.
            <br />
            VITANLY provides nutrition support and does not replace
            professional medical care.
          </p>
        </div>
      </div>
    </footer>
  );
}
