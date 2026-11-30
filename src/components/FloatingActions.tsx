import { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { buildWhatsAppLink } from '../data/siteData';

export function FloatingActions() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 480);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsappUrl = buildWhatsAppLink(
    'Assalam-o-Alaikum! I am visiting the Gulshan Decorators & Caterers website and would like to enquire about an upcoming event.'
  );

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2.5 sm:bottom-6 sm:right-6">
      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C9A45C]/50 bg-[#FFF9F0] text-[#541B2B] shadow-md transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#EDE2D2] focus-visible:outline-2 focus-visible:outline-[#C9A45C]"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </button>
      )}

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Gulshan Decorators & Caterers"
        className="group inline-flex h-12 items-center gap-2.5 rounded-full bg-[#25D366] px-4 text-sm font-semibold text-[#111B21] shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#20bd5a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
      >
        <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline whitespace-nowrap">WhatsApp Us</span>
      </a>
    </div>
  );
}
