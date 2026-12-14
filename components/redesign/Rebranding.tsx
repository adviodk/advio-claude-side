import Image from "next/image";
import FontTheme from "@/components/FontTheme";
import { fontVariables } from "@/components/fontThemes";
import { serif, mono } from "./fonts";
import LoopVideo from "./LoopVideo";

const tokens = {
  "--bg": "#dbd8d4",
  "--ink": "#1a1a1a",
  "--muted": "#5f5d59",
} as React.CSSProperties;

// How far the "almost ready" bar fills up.
const PROGRESS = 82;

/**
 * Temporary front page while Advio is being rebranded: the canal drawing
 * from the hero plays full-screen behind a short message and a loading bar.
 */
export default function Rebranding() {
  return (
    <div style={tokens} className="text-[var(--ink)]">
      <FontTheme variables={fontVariables}>
        <main className="relative flex min-h-svh flex-col overflow-hidden bg-[var(--bg)]">
          {/* The canal drawing, with the 5-second loop fading in over it */}
          <div aria-hidden className="absolute inset-0">
            <Image src="/hero/ink/kanal.webp" alt="" fill preload quality={90} sizes="100vw" className="object-cover" />
            <LoopVideo
              src="/hero/ink/kanal.mp4"
              mobileSrc="/hero/ink/kanal-mobile.mp4"
              className="absolute inset-0 h-full w-full object-cover"
            />
            {/* Soft light veil in the middle, so the text always reads cleanly */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_50%_48%,rgba(219,216,212,0.9)_0%,rgba(219,216,212,0.6)_55%,rgba(219,216,212,0.15)_100%)]" />
          </div>

          <header className="relative z-10 px-4 py-5 sm:px-8 sm:py-6">
            <span className="inline-block rounded-[3px] bg-white px-4 py-3 shadow-[0_10px_24px_-14px_rgba(20,22,20,0.4)] sm:px-5 sm:py-3.5">
              <Image
                src="/assets/ADVIOLOGONYT.png"
                alt="Advio"
                width={2000}
                height={667}
                preload
                className="h-5 w-auto brightness-0 sm:h-6"
              />
            </span>
          </header>

          <section className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pb-16 text-center">
            <p className={`${mono.className} text-[11px] uppercase tracking-[0.32em] text-[var(--muted)]`}>
              Rebranding
            </p>
            <h1
              className={`${serif.className} mt-5 max-w-[14ch] text-[3rem] font-normal leading-[1.02] tracking-[-0.01em] sm:text-[4.6rem] lg:text-[5.4rem]`}
            >
              Advio får et <em className="italic">nyt</em> udtryk
            </h1>
            <p className="mt-6 max-w-[30rem] text-balance text-[16px] leading-relaxed text-[var(--ink)]/75 sm:text-[18px]">
              Vi lægger sidste hånd på vores nye hjemmeside. Kig forbi igen om lidt – vi er næsten klar.
            </p>

            <div
              className="mt-10 w-full max-w-[320px]"
              role="progressbar"
              aria-label="Ny hjemmeside på vej"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={PROGRESS}
            >
              <div className="relative h-[3px] overflow-hidden rounded-full bg-black/15">
                <div
                  className="rebrand-fill relative h-full overflow-hidden rounded-full bg-[var(--ink)]"
                  style={{ width: `${PROGRESS}%` }}
                >
                  <span className="rebrand-shine absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/70 to-transparent" />
                </div>
              </div>
              <div className={`${mono.className} mt-3 flex justify-between text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]`}>
                <span>Næsten klar</span>
                <span>{PROGRESS} %</span>
              </div>
            </div>
          </section>

          <footer className={`${mono.className} relative z-10 px-6 pb-6 text-center text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]`}>
            © {new Date().getFullYear()} Advio ·{" "}
            <a href="mailto:simon@advio.dk" className="normal-case tracking-normal underline decoration-black/25 underline-offset-4 hover:decoration-black/60">
              simon@advio.dk
            </a>
          </footer>
        </main>
      </FontTheme>
    </div>
  );
}
