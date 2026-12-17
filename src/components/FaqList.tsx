import { ChevronDown } from 'lucide-react';

export default function FaqList({ title, items }: { title: string; items: ReadonlyArray<{ question: string; answer: string }> }) {
  return (
    <section aria-labelledby="faq-heading" className="mt-14">
      <h2 id="faq-heading" className="mb-6 font-heading text-2xl font-bold text-ink">{title}</h2>
      <div className="divide-y divide-line rounded-2xl border border-line bg-white">
        {items.map((item) => (
          <details key={item.question} className="group px-5 py-4 open:bg-mint/50 sm:px-6">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bengali font-semibold text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald">
              {item.question}
              <ChevronDown aria-hidden="true" className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" />
            </summary>
            <p className="mt-3 max-w-3xl font-bengali text-sm leading-7 text-muted">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
