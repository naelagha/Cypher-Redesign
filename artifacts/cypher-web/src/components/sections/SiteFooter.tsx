import { Instagram, Twitter, Facebook, Youtube } from 'lucide-react';

const shopLinks = ["Single Origins", "Blends", "Capsules", "Drip Box", "Cold Brew", "Bundles"];
const learnLinks = ["Coffee Quiz", "Cypher Academy", "Blog", "Brew Guides"];
const companyLinks = ["About Us", "Nabtih", "Merch", "Contact", "Careers"];
const paymentBadges = ["VISA", "MC", "AMEX", "APPLE PAY"];

export default function SiteFooter() {
  return (
    <footer className="bg-[#0a0a0a] pt-16 pb-8 px-6 md:px-12 border-t border-[#1a1a1a]">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <img
              src="https://www.bycypher.com/cdn/shop/files/CYP_new_Logo_2022_1_170x.png?v=1645780332"
              alt="Cypher Urban Roastery"
              className="h-[52px] w-auto mb-4 opacity-90"
            />
            <p className="text-[14px] text-[#B8B4AE] leading-[1.6] mb-5">
              Where craft meets culture — specialty coffee roasted in the heart of the UAE.
            </p>
            <div className="flex gap-3">
              {[Instagram, Twitter, Facebook, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-full border border-[#444] flex items-center justify-center text-[#C8C4BE] text-sm hover:border-[#00B18F] hover:text-[#00B18F] transition-colors"
                  data-testid={`link-social-${i}`}
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-space text-[12px] font-bold tracking-[.1em] uppercase text-white mb-4">Shop</h4>
            <div className="flex flex-col gap-2">
              {shopLinks.map(link => (
                <a key={link} href="#" className="text-[13px] text-[#B8B4AE] hover:text-[#00B18F] transition-colors">
                  {link}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-space text-[12px] font-bold tracking-[.1em] uppercase text-white mb-4">Learn</h4>
            <div className="flex flex-col gap-2">
              {learnLinks.map(link => (
                <a key={link} href="#" className="text-[13px] text-[#B8B4AE] hover:text-[#00B18F] transition-colors">
                  {link}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-space text-[12px] font-bold tracking-[.1em] uppercase text-white mb-4">Company</h4>
            <div className="flex flex-col gap-2">
              {companyLinks.map(link => (
                <a key={link} href="#" className="text-[13px] text-[#B8B4AE] hover:text-[#00B18F] transition-colors">
                  {link}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-[#1a1a1a] pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-[13px] text-[#A8A49E]">
            © {new Date().getFullYear()} Cypher Urban Roastery. All rights reserved.
          </p>
          <div className="flex gap-2">
            {paymentBadges.map(badge => (
              <span
                key={badge}
                className="bg-[#1a1a1a] border border-[#333] rounded px-2.5 py-0.5 text-[12px] text-[#C4C0BA] font-semibold"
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
