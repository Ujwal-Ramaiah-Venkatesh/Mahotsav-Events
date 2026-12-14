import { BookOpen, Home, Images, LayoutGrid, PhoneCall } from 'lucide-react';
import { NavSectionId } from './Navbar';
import { scrollToSection } from '../utils/scroll';

interface MobileBottomNavProps {
  activeSection: NavSectionId;
}

const ITEMS: { id: NavSectionId; label: string; Icon: typeof Home }[] = [
  { id: 'home', label: 'Home', Icon: Home },
  { id: 'services', label: 'Services', Icon: LayoutGrid },
  { id: 'gallery', label: 'Gallery', Icon: Images },
  { id: 'brochures', label: 'Brochures', Icon: BookOpen },
  { id: 'contact', label: 'Contact', Icon: PhoneCall },
];

export function MobileBottomNav({ activeSection }: MobileBottomNavProps) {
  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-brand/12 bg-white/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <div className="grid h-[68px] grid-cols-5 items-center px-1">
        {ITEMS.map(({ id, label, Icon }) => {
          const active = activeSection === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => scrollToSection(id)}
              className={`flex flex-col items-center justify-center gap-1 py-1.5 transition-colors ${
                active ? 'text-brand' : 'text-muted'
              }`}
            >
              <span
                className={`flex h-7 w-11 items-center justify-center rounded-lg transition-colors ${
                  active ? 'bg-brand-tint text-brand' : ''
                }`}
              >
                <Icon className={`h-4 w-4 ${active ? 'text-accent' : ''}`} />
              </span>
              <span className="text-[10px] font-semibold tracking-wide">{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
