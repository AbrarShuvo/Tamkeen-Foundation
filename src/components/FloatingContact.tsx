import { MessageCircle, Phone } from 'lucide-react';
import { fact } from '@/lib/brand-content';
import { telLink, whatsappLink } from '@/lib/contact-settings';
import type { Language } from '@/lib/translations';

/** Always-visible call and WhatsApp buttons in the bottom corner. */
export default function FloatingContact({ lang }: { lang: Language }) {
  const bn = lang === 'bn';
  const phone = fact('phone', lang);
  const round = 'flex h-14 w-14 items-center justify-center rounded-full text-white shadow-[0_10px_28px_-10px_rgb(5_42_34/0.55)] transition-transform duration-150 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald';
  return (
    <div className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 flex flex-col gap-3 print:hidden sm:right-6">
      <a href={whatsappLink(bn ? 'আসসালামু আলাইকুম। তামকীন মডেল মাদরাসা সম্পর্কে জানতে চাই।' : 'Assalamu alaikum. I would like to ask about Tamkeen Model Madrasa.')} target="_blank" rel="noreferrer" aria-label={bn ? 'WhatsApp-এ বার্তা পাঠান' : 'Message us on WhatsApp'} className={`${round} bg-emerald hover:bg-leaf`}>
        <MessageCircle aria-hidden="true" className="h-6 w-6" />
      </a>
      {phone.startsWith('[') ? null : (
        <a href={telLink(phone)} aria-label={bn ? `অফিসে কল করুন: ${phone}` : `Call the office: ${phone}`} className={`${round} bg-deep hover:bg-emerald`}>
          <Phone aria-hidden="true" className="h-6 w-6" />
        </a>
      )}
    </div>
  );
}
