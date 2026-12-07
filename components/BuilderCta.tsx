import Image from "next/image";
import Link from "next/link";
import { BUILDER_T } from "@/lib/builder";
import { CAKE_IMG } from "@/lib/cakes";
import type { Locale } from "@/lib/i18n";

/** Real made-to-order cakes (a name cake, a crown birthday cake, a tall layered one): proof that any idea gets made. */
const REAL: (keyof typeof CAKE_IMG)[] = ["olivia", "tarta-birthday", "sueno-frambuesa"];

export default function BuilderCta({ locale }: { locale: Locale }) {
  const T = BUILDER_T[locale];
  return (
    <Link href={`/${locale}/tartas/crear`} className="group mt-20 grid items-center gap-8 overflow-hidden rounded-[2rem] bg-stage-2 px-6 pt-8 md:mt-28 md:grid-cols-[1.2fr_1fr] md:px-10 md:pt-10">
      <div className="relative flex items-end justify-center gap-2 pb-6 md:gap-5 md:pb-8" aria-hidden>
        <span className="floor absolute -left-6 -right-6 bottom-0 h-8 md:-left-10 md:-right-[100%] md:h-10" />
        {REAL.map((k, i) => {
          const c = CAKE_IMG[k];
          return (
            <div key={k} className={`relative w-1/3 transition-transform duration-500 group-hover:-translate-y-1 ${i === 1 ? "max-w-[190px]" : "max-w-[160px]"}`}>
              <span className="contact-shadow absolute -bottom-1 left-1/2 h-4 w-3/4 -translate-x-1/2" />
              <Image src={c.src} alt="" width={c.w} height={c.h} sizes="(min-width:768px) 190px, 30vw" className="relative h-auto w-full" />
            </div>
          );
        })}
      </div>
      <div className="pb-10 text-center md:py-12 md:text-left">
        <h3 className="font-serif-d text-4xl md:text-6xl">{T.cta_home}</h3>
        <p className="mt-3 text-lg text-cocoa/75">{T.cta_home_sub}</p>
        <span className="btn mt-6 bg-coral px-8 text-white transition-colors group-hover:bg-coral-dark">{T.cta_home}</span>
      </div>
    </Link>
  );
}
