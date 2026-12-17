import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { mapLink, telLink, whatsappLink } from '@/lib/contact-settings';
import type { CampusProfile } from '@/lib/site-data';
import type { Language } from '@/lib/translations';

const base = 'inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-[background-color,transform] duration-150 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald';

/** Call, WhatsApp and map buttons for one branch. */
export default function ContactButtons({ campus, lang }: { campus: CampusProfile; lang: Language }) {
  const bn = lang === 'bn';
  const phone = campus.phones[0];
  const name = bn ? campus.name : campus.nameEn;
  const map = campus.mapUrl?.startsWith('https://') ? campus.mapUrl : mapLink(campus.mapQuery);
  const greeting = bn ? `আসসালামু আলাইকুম। ${name} সম্পর্কে জানতে চাই।` : `Assalamu alaikum. I'd like to ask about the ${name}.`;
  return (
    <div className="flex flex-wrap gap-2.5">
      {phone ? (
        <a href={telLink(phone)} className={`${base} bg-deep text-white hover:bg-emerald`}>
          <Phone aria-hidden="true" className="h-4 w-4" />{bn ? 'কল করুন' : 'Call'}
        </a>
      ) : null}
      <a href={whatsappLink(greeting)} target="_blank" rel="noreferrer" className={`${base} bg-mint text-deep hover:bg-[#d4eadd]`}>
        <MessageCircle aria-hidden="true" className="h-4 w-4" />WhatsApp
      </a>
      <a href={map} target="_blank" rel="noreferrer" className={`${base} border border-line bg-white text-ink hover:border-emerald`}>
        <MapPin aria-hidden="true" className="h-4 w-4 text-gold" />{bn ? 'ম্যাপে দেখুন' : 'Map'}
      </a>
    </div>
  );
}
