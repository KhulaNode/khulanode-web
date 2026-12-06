import Image from 'next/image';
import Link from 'next/link';

export default function HomeHero() {
  return (
    <section
      aria-labelledby="home-hero-title"
      className="overflow-hidden bg-[#081728] text-white"
    >
      <div className="container">
        <div className="grid items-center gap-10 py-14 sm:py-16 lg:grid-cols-[1.15fr_1fr] lg:gap-14 lg:py-24">
          <div>
            <h1
              id="home-hero-title"
              className="max-w-xl text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-[1.06] tracking-[-0.045em]"
            >
              Websites and digital systems{' '}
              <span className="text-[#69e2e8]">for growing businesses.</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-slate-300">
              KhulaNode builds business websites and connects the tools behind them,
              from online payments and subscriptions to day-to-day operations.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="rounded-lg bg-[#69e2e8] px-5 py-3 font-semibold text-[#081728] hover:bg-[#a0eff2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#69e2e8]"
              >
                Start a project
              </Link>
              <Link
                href="/solutions"
                className="rounded-lg border border-slate-500 px-5 py-3 font-semibold text-white hover:border-[#69e2e8] hover:text-[#69e2e8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#69e2e8]"
              >
                Explore services <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>

          <div className="relative isolate flex min-h-64 flex-col justify-end overflow-hidden rounded-3xl border border-[#69e2e8]/30 bg-[#0e2940] sm:min-h-80 lg:min-h-[25rem]">
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,#1a5471,transparent_75%)]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-[radial-gradient(circle,#8ddce7_1px,transparent_1px)] opacity-20 [background-size:20px_20px]"
            />
            <div className="flex flex-1 items-center justify-center px-8 py-8">
              <div className="w-full max-w-[18rem] rounded-2xl border border-white/70 bg-[#eefbff] shadow-[0_12px_60px_#040b1766]">
                <Image
                  src="/pictures/Main%20Logo.png"
                  width={1080}
                  height={719}
                  alt="KhulaNode"
                  priority
                  sizes="(max-width: 479px) 65vw, 288px"
                  className="h-auto w-full"
                />
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#69e2e8]/25 bg-[#081728]/80 px-5 py-3.5 sm:px-6">
              <span className="text-sm text-slate-300">Our products</span>
              <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm font-semibold text-[#a0eff2]">
                <li>KhulaMail</li>
                <li>KhulaSync</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-white/15 py-5">
          <p className="text-sm text-slate-300">Selected client work</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-white">
            <li>Dawn Transportation</li>
            <li>LSTE</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
