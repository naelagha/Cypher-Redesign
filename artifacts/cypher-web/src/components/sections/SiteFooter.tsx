import { Instagram, Facebook } from 'lucide-react';

/** TikTok glyph — lucide ships no brand icon for it. */
function TikTok({ size = 15 }: { size?: number; strokeWidth?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16.6 5.8a4.3 4.3 0 0 1-1.1-2.8h-3v12.2a2.6 2.6 0 1 1-2.6-2.6c.27 0 .53.04.78.12V9.6a5.6 5.6 0 1 0 4.82 5.54V8.9a7.2 7.2 0 0 0 4.2 1.35v-3a4.3 4.3 0 0 1-3.1-1.45z" />
    </svg>
  );
}
import { Link } from 'wouter';
import { ArabicKicker } from '@/components/RoasterStamp';
import { PrintRosetteSeal } from '@/components/PrintAccents';
import { CipherWatermark } from '@/components/BrandArtwork';

type FLink = { label: string; href: string; route?: boolean };

const shopLinks: FLink[] = [
  { label: 'Coffee beans', href: '/#shop-coffee' },
  { label: 'Award-winning (Nobility)', href: '/nobility', route: true },
  { label: 'Panama Geisha Reserve', href: '/geisha', route: true },
  { label: 'Tea & Matcha', href: '/#tea-matcha' },
  { label: 'Capsules', href: '/capsules', route: true },
  { label: 'Brew Gear (machines & gear)', href: '/brew-gear', route: true },
  { label: 'Nabtih pantry', href: '/#nabtih-world' },
  { label: 'Cypher merch', href: '/#merch' },
  { label: 'Best sellers', href: '/#best-sellers' },
];

const learnLinks: FLink[] = [
  { label: 'Coffee quiz', href: '/quiz', route: true },
  { label: 'Cypher Academy', href: '/#academy' },
  { label: 'Free brew guides', href: '/#brew-guides' },
  { label: 'Our story', href: '/our-story', route: true },
  { label: 'Wholesale & green coffee', href: '/wholesale', route: true },
  { label: 'Contact', href: '/contact', route: true },
];

const clubLinks: FLink[] = [
  { label: 'The Cypher Club', href: '/subscription', route: true },
  { label: 'How it works', href: '/subscription#how-it-works', route: true },
  { label: 'Savings calculator', href: '/#roi-calculator' },
  { label: 'Find your coffee', href: '/#start-here' },
];

const paymentBadges = ['VISA', 'MC', 'AMEX', 'APPLE PAY'];

function FooterLink({ link }: { link: FLink }) {
  const cls = 'text-[13.5px] text-[#F4EBDB]/70 hover:text-[#00B18F] transition-colors';
  return link.route ? (
    <Link href={link.href} className={cls}>{link.label}</Link>
  ) : (
    <a href={link.href} className={cls}>{link.label}</a>
  );
}

function Column({ title, links }: { title: string; links: FLink[] }) {
  return (
    <div>
      <h4 className="font-stamp text-[11px] uppercase tracking-[0.08em] text-[#00B18F] mb-4">{title}</h4>
      <div className="flex flex-col gap-2.5">
        {links.map(l => <FooterLink key={l.label} link={l} />)}
      </div>
    </div>
  );
}

export default function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-[#202223] text-[#F4EBDB] border-t-4 border-black">
      {/* halftone print texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          opacity: 0.4,
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1.4px)',
          backgroundSize: '7px 7px',
        }}
      />
      <CipherWatermark color="#FBF5EA" opacity={0.045} size={150} />

      {/* Poster colophon band */}
      <div className="relative z-10 border-b border-white/12 px-6 md:px-12 py-14">
        <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-[620px]">
            <ArabicKicker ar="محمصة سايفر الحضرية" en="Dubai, UAE · Since 2017" dark />
            <h2
              className="font-display text-[34px] sm:text-[44px] md:text-[52px] uppercase leading-[0.98] text-[#F4EBDB]"
              style={{ textShadow: '2px 2px 0 rgba(0,0,0,0.3)' }}
            >
              Where craft<br className="hidden sm:block" /> meets culture.
            </h2>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/subscription"
                className="inline-flex items-center gap-2 bg-[#00B18F] text-black text-[14px] font-bold px-6 py-3.5 rounded-[3px] hover:bg-[#00B18F]/90 transition-colors"
              >
                Join The Cypher Club
              </Link>
              <a
                href="/#shop-coffee"
                className="inline-flex items-center gap-2 border border-white/35 text-[#F4EBDB] text-[14px] font-bold px-6 py-3.5 rounded-[3px] hover:border-white hover:bg-white/10 transition-colors"
              >
                Shop coffee
              </a>
            </div>
          </div>
          <div className="hidden lg:block shrink-0">
            <PrintRosetteSeal
              idSuffix="footer"
              text="SPECIALTY GRADE · DIRECT TRADE · ROASTED FRESH · "
              centerLabel="CYP"
              sizeClass="w-[124px] h-[124px]"
            />
          </div>
        </div>
      </div>

      {/* Link columns */}
      <div className="relative z-10 px-6 md:px-12 py-12">
        <div className="max-w-[1400px] mx-auto grid grid-cols-2 sm:grid-cols-4 gap-10">
          <div className="col-span-2 sm:col-span-1">
            <img
              src="https://www.bycypher.com/cdn/shop/files/CYP_new_Logo_2022_1_170x.png?v=1645780332"
              alt="Cypher Urban Roastery"
              className="h-[48px] w-auto mb-4 opacity-90"
            />
            <p className="text-[13.5px] text-[#F4EBDB]/70 leading-[1.6] mb-5 max-w-[260px]">
              Specialty coffee roasted fresh every week in Dubai. Direct trade, shipped worldwide.
            </p>
            <div className="flex gap-2.5">
              {[
                { Icon: Instagram, href: 'https://www.instagram.com/by_cypher/', label: 'Cypher on Instagram' },
                { Icon: Facebook, href: 'https://www.facebook.com/ByCypher/', label: 'Cypher on Facebook' },
                { Icon: TikTok, href: 'https://www.tiktok.com/@by_cypher', label: 'Cypher on TikTok' },
              ].map(({ Icon, href, label }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="w-11 h-11 rounded-[3px] border border-white/20 flex items-center justify-center text-[#F4EBDB]/75 hover:border-[#00B18F] hover:text-[#00B18F] transition-colors"
                  data-testid={`link-social-${i}`}
                >
                  <Icon size={16} strokeWidth={1.75} />
                </a>
              ))}
            </div>
          </div>

          <Column title="Shop" links={shopLinks} />
          <Column title="Learn" links={learnLinks} />
          <Column title="The Club & more" links={clubLinks} />
        </div>
      </div>

      <div className="relative z-10 border-t border-white/10 px-6 md:px-12 py-6">
        <div className="max-w-[1400px] mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-[13px] text-[#F4EBDB]/55">
            © {new Date().getFullYear()} Cypher Urban Roastery. All rights reserved.
          </p>
          <div className="flex gap-2">
            {paymentBadges.map(badge => (
              <span
                key={badge}
                className="bg-black border border-white/15 rounded-[4px] px-2.5 py-0.5 font-stamp text-[11px] text-[#F4EBDB]/75"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
