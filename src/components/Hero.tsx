import Image from "next/image";
import Link from "next/link";
import { hero } from "@/data/mock";

export default function Hero() {
  return (
    <section className="relative min-h-[88vh] w-full overflow-hidden bg-stone-950 md:min-h-[94vh]">
      <Image
        src={hero.image}
        alt={hero.imageAlt}
        fill
        priority
        unoptimized
        sizes="100vw"
        className="object-cover object-center"
        style={{ objectPosition: hero.objectPosition }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-stone-950/75 via-stone-950/30 to-stone-950/15" />

      <div className="relative z-10 mx-auto flex min-h-[88vh] max-w-7xl flex-col justify-end px-4 pb-14 md:min-h-[94vh] md:px-8 md:pb-20">
        <div className="hero-fade-up max-w-3xl">
          <p className="hero-fade-up-delay-1 mb-4 text-xs font-medium uppercase tracking-[0.35em] text-white/75">
            {hero.eyebrow}
          </p>
          <h1 className="hero-fade-up-delay-2 text-4xl font-light leading-[1.1] tracking-tight text-white sm:text-5xl md:text-7xl">
            {hero.title}
          </h1>
          <p className="hero-fade-up-delay-3 mt-5 max-w-md text-sm leading-relaxed text-white/80 md:text-base">
            {hero.subtitle}
          </p>
          <Link
            href={hero.cta.href}
            className="hero-fade-up-delay-4 mt-8 inline-flex items-center border border-white/80 px-8 py-3 text-xs font-medium uppercase tracking-[0.25em] text-white transition-colors hover:bg-white hover:text-stone-900"
          >
            {hero.cta.label}
          </Link>
        </div>

        <div className="hero-fade-up-delay-5 mt-12 grid max-w-3xl grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
          {hero.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-sm border border-white/15 bg-white/5 px-5 py-4 backdrop-blur-sm"
            >
              <p className="text-lg font-medium text-white md:text-xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.15em] text-white/60">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
