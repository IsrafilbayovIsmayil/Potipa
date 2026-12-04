import Link from "next/link";
import CakeArt from "@/components/CakeArt";
import { BUILDER_T, DEFAULT_DESIGN, type Design } from "@/lib/builder";
import type { Locale } from "@/lib/i18n";

const SAMPLES: Design[] = [
  DEFAULT_DESIGN,
  { ...DEFAULT_DESIGN, size: "s12", colour: "#b6c733", drip: "none", finish: "liso", borderTop: "volantes", borderBottom: "volantes", toppings: ["fresas"], decor: ["corazones"] },
  { ...DEFAULT_DESIGN, size: "s15", colour: "#9b87c9", drip: "none", finish: "liso", borderTop: "conchas", borderBottom: "conchas", toppings: ["arandanos"], decor: [] },
];

export default function BuilderCta({ locale }: { locale: Locale }) {
  const T = BUILDER_T[locale];
  return (
    <Link href={`/${locale}/tartas/crear`} className="group mt-20 grid items-center gap-6 rounded-[2rem] bg-stage-2 p-6 md:mt-28 md:grid-cols-[1.2fr_1fr] md:p-10">
      <div className="flex items-end justify-center gap-2 md:gap-4" aria-hidden>
        {SAMPLES.map((d, i) => <CakeArt key={i} design={d} idPrefix={`cta${i}`} className={`w-1/3 transition-transform duration-500 group-hover:-translate-y-1 ${i === 1 ? "h-40 md:h-60" : "h-36 md:h-52"}`} />)}
      </div>
      <div className="text-center md:text-left">
        <h3 className="font-serif-d text-4xl md:text-6xl">{T.cta_home}</h3>
        <p className="mt-3 text-lg text-cocoa/75">{T.cta_home_sub}</p>
        <span className="btn mt-6 bg-coral px-8 text-white transition-colors group-hover:bg-coral-dark">{T.cta_home}</span>
      </div>
    </Link>
  );
}
