import SiteHeader from '@/components/sections/SiteHeader';
import SiteFooter from '@/components/sections/SiteFooter';
import { StampButton } from '@/components/StampButton';
import { ArabicKicker } from '@/components/RoasterStamp';
import { SparkleMark } from '@/components/PrintAccents';
import DecodeText from '@/components/DecodeText';

/**
 * On-brand 404 — a real page users land on, not a dev card. Plays on the cipher
 * theme: this page is "encrypted / never existed", with clear ways back.
 */
export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F4EBDB]">
      <SiteHeader />

      <main className="relative flex flex-1 items-center justify-center overflow-hidden px-6 py-20">
        {/* faint cipher wash */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 select-none font-stamp text-[11px] leading-[2.4] tracking-[0.3em] text-black/[0.04]"
          style={{ wordBreak: 'break-all' }}
        >
          {'01000100 01000101 01000011 01001111 01000100 01000101 · صفر · 404 · '.repeat(80)}
        </div>

        <div className="relative z-10 mx-auto max-w-[620px] text-center">
          <div className="flex justify-center">
            <ArabicKicker ar="صفحة غير موجودة" en="Page not found" align="center" />
          </div>

          <h1 className="font-display text-[88px] leading-[0.9] text-black sm:text-[128px]">
            <DecodeText as="span" text="404" trigger="view" duration={1100} />
          </h1>

          <div className="mt-2 flex items-center justify-center gap-2">
            <SparkleMark size={16} className="text-[#0A8A6F]" />
            <h2 className="font-display text-[22px] uppercase tracking-tight text-black sm:text-[28px]">
              This page is encrypted.
            </h2>
            <SparkleMark size={16} className="text-[#0A8A6F]" />
          </div>

          <p className="mx-auto mt-4 max-w-[440px] text-[15px] leading-[1.65] text-[#45494B]">
            This one we couldn&apos;t decode — the link is broken or the page never existed.
            Let&apos;s get you back to something you can brew.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <StampButton href="/" tone="ink" size="md">
              Back to the roastery
            </StampButton>
            <StampButton href="/#shop-coffee" tone="green" size="md">
              Shop coffee
            </StampButton>
            <StampButton href="/quiz" tone="cream" size="md">
              Decode your cup
            </StampButton>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
