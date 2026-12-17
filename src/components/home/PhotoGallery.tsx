import Image from 'next/image';
import { Container, SectionHeading } from '@/components/brand/ui';
import { gallery, pick } from '@/lib/brand-content';
import type { Language } from '@/lib/translations';
import { withBasePath } from '@/lib/base-path';

export function GalleryGrid({ lang, count = 5 }: { lang: Language; count?: number }) {
  const photos = gallery.photos.slice(0, count);
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:grid-rows-2">
      {photos.map((photo, index) => (
        <figure key={photo.src} className={`overflow-hidden rounded-2xl bg-mint ${index === 0 ? 'col-span-2 lg:row-span-2' : ''}`}>
          <Image
            src={withBasePath(photo.src)}
            alt={pick(photo.alt, lang)}
            width={photo.width}
            height={photo.height}
            sizes={index === 0 ? '(max-width: 1023px) 100vw, 50vw' : '(max-width: 1023px) 50vw, 25vw'}
            className={`h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03] ${index === 0 ? 'aspect-[16/10] lg:aspect-auto' : 'aspect-[4/3]'}`}
          />
        </figure>
      ))}
    </div>
  );
}

export default function PhotoGallery({ lang }: { lang: Language }) {
  return (
    <section aria-labelledby="gallery-title" className="bg-white py-20 sm:py-28">
      <Container>
        <SectionHeading id="gallery-title" eyebrow={pick(gallery.eyebrow, lang)} title={pick(gallery.title, lang)} side={pick(gallery.side, lang)} />
        <div className="mt-14"><GalleryGrid lang={lang} /></div>
      </Container>
    </section>
  );
}
