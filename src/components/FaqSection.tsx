import { Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/siteContent';

export function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-28 faq-accordion bg-[#F6F8FC] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center rounded-lg bg-[#F1F5FB] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#01245A]">
            Veelgestelde vragen
          </span>
          <h2
            id="faq-heading"
            className="mt-4 text-3xl font-extrabold tracking-tight text-[#01245A] sm:text-4xl"
          >
            Helder over wat we wel en niet doen
          </h2>
        </div>

        <div className="mt-10 space-y-3.5">
          {FAQ_ITEMS.map((item, idx) => (
            <details key={item.question} open={idx === 0}>
              <summary>
                <span className="faq-marker" aria-hidden="true">
                  <Plus className="h-4 w-4" />
                </span>
                <span>{item.question}</span>
              </summary>
              <div className="px-6 pb-6 pl-[4.25rem] text-sm leading-relaxed text-slate-600 sm:text-base font-body">
                {item.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
