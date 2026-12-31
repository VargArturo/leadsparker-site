import { faqs } from "@/content/system";

export function FAQ() {
  return (
    <section id="faq" className="px-5 pb-16 sm:px-8 md:pb-24">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
        <h2 className="text-4xl leading-none sm:text-6xl">FAQ</h2>
        <div className="border-t border-rule">
          {faqs.map((faq) => (
            <details key={faq.q} className="group border-b border-rule">
              <summary className="flex cursor-pointer items-center justify-between gap-6 py-4 text-lg font-semibold">
                {faq.q}
                <svg aria-hidden viewBox="0 0 16 16" className="size-4 shrink-0 transition-transform group-open:rotate-45">
                  <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </summary>
              <p className="max-w-2xl pb-5 leading-relaxed text-muted">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
