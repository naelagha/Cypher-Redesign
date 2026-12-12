import { Instagram, Twitter, Facebook, Youtube } from 'lucide-react';
import { Link } from 'wouter';
import { ArabicKicker } from '@/components/RoasterStamp';

const shopLinks = ['Single Origins', 'Blends', 'Capsules', 'Drip Box', 'Cold Brew', 'Bundles'];
const learnLinks = ['Coffee Quiz', 'Cypher Academy', 'Blog', 'Brew Guides'];
const companyLinks = ['About Us', 'Nabtih', 'Merch', 'Contact', 'Careers'];
const paymentBadges = ['VISA', 'MC', 'AMEX', 'APPLE PAY'];

export default function SiteFooter() {
  return (
    <footer className="bg-black pt-16 pb-8 px-6 md:px-12 border-t border-white/10">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <img
              src="https://www.bycypher.com/cdn/shop/files/CYP_new_Logo_2022_1_170x.png?v=1645780332"
              alt="Cypher Urban Roastery"
              className="h-[52px] w-auto mb-4 opacity-90"
            />
            <ArabicKicker ar="محمصة سايفر" en="Urban Roastery" dark />
            <p className="text-[14px] text-[#FBF5EA]/75 leading-[1.6] mb-5">
              Where craft meets culture — specialty coffee roasted in the heart of the UAE.
            </p>
            <div className="flex gap-2.5">
              {[Instagram, Twitter, Facebook, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-[6px] border border-white/20 flex items-center justify-center text-[#FBF5EA]/75 hover:border-[#00B18F] hover:text-[#00B18F] transition-colors"
                  data-testid={`link-social-${i}`}
                >
                  <Icon size={15} strokeWidth={1.75} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-[13px] text-[#FBF5EA] uppercase mb-4">Shop</h4>
            <div className="flex flex-col gap-2">
              {shopLinks.map(link => (
                <a key={link} href="#shop-coffee" className="text-[13px] text-[#FBF5EA]/70 hover:text-[#00B18F] transition-colors">
                  {link}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-[13px] text-[#FBF5EA] uppercase mb-4">Learn</h4>
            <div className="flex flex-col gap-2">
              {learnLinks.map(link =>
                link === 'Coffee Quiz' ? (
                  <Link
                    key={link}
                    href="/quiz"
                    className="text-[13px] text-[#FBF5EA]/70 hover:text-[#00B18F] transition-colors"
                  >
                    {link}
                  </Link>
                ) : (
                  <a key={link} href="#academy" className="text-[13px] text-[#FBF5EA]/70 hover:text-[#00B18F] transition-colors">
                    {link}
                  </a>
                )
              )}
            </div>
          </div>

          <div>
            <h4 className="font-display text-[13px] text-[#FBF5EA] uppercase mb-4">Company</h4>
            <div className="flex flex-col gap-2">
              {companyLinks.map(link => (
                <a key={link} href="#nabtih-world" className="text-[13px] text-[#FBF5EA]/70 hover:text-[#00B18F] transition-colors">
                  {link}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-[13px] text-[#FBF5EA]/60">
            © {new Date().getFullYear()} Cypher Urban Roastery. All rights reserved.
          </p>
          <div className="flex gap-2">
            {paymentBadges.map(badge => (
              <span
                key={badge}
                className="bg-[#202223] border border-white/15 rounded-[4px] px-2.5 py-0.5 font-stamp text-[11px] text-[#FBF5EA]/75"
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
