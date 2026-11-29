import { whatsappLink } from '@/config/site';
import { useScrolled } from '@/hooks/useScrolled';
import { WhatsappIcon } from '@/components/ui/SocialIcons';

/** Floating WhatsApp button — appears once the visitor scrolls past the hero. */
export function FloatingActions() {
  const show = useScrolled(700);
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp (demo number)"
      className={`fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#1f7a4d] text-white shadow-xl shadow-ink/30 transition-all duration-500 hover:scale-105 sm:bottom-8 sm:right-8 ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
      }`}
      tabIndex={show ? 0 : -1}
    >
      <WhatsappIcon className="h-6 w-6" />
    </a>
  );
}
