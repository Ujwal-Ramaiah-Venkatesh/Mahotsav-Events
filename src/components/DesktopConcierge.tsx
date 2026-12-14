import { MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteData';

export function DesktopConcierge() {
  return (
    <div className="fixed bottom-6 right-6 z-40 hidden items-center gap-2.5 lg:flex">
      <a
        href={BUSINESS_INFO.phoneHref}
        className="inline-flex items-center gap-2 rounded-xl border border-brand/20 bg-white/95 px-4 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-brand shadow-luxury backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-accent"
      >
        <Phone className="h-3.5 w-3.5 text-accent" />
        <span>Call Us</span>
      </a>
      <a
        href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
          'Namaste Mahotsav Events Davangere! I would like to discuss an upcoming event.'
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-xl border border-accent/60 bg-brand px-4 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-luxury transition-all hover:-translate-y-0.5 hover:bg-brand-dark"
      >
        <MessageCircle className="h-3.5 w-3.5 text-accent-light" />
        <span>WhatsApp Concierge</span>
      </a>
    </div>
  );
}
