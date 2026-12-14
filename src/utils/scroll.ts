/**
 * Deterministic smooth scroll helper aligning target sections cleanly below the sticky navbar.
 * Mobile (< 768px): 64px header offset; Desktop (>= 768px): 76px header offset.
 */
export function scrollToSection(sectionId: string): void {
  if (typeof window === 'undefined') return;

  if (sectionId === 'top' || sectionId === 'home') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const target = document.getElementById(sectionId);
  if (!target) return;

  const isDesktop = window.innerWidth >= 768;
  const headerOffset = isDesktop ? 76 : 64;
  const rect = target.getBoundingClientRect();
  const absoluteTop = rect.top + window.scrollY - headerOffset;

  window.scrollTo({
    top: Math.max(0, absoluteTop),
    behavior: 'smooth',
  });
}
