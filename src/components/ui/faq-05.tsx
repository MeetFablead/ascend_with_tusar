// FAQ 5 from Hirael <https://hirael.com/blocks/faqs/faq-05>
// MIT · Mohammad Shehadeh · https://github.com/MohammadShehadeh/hirael

"use client";

import * as React from "react";
import { Phone } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export interface FaqItemData {
  id: string;
  q: string;
  a: string;
}

const DEFAULT_FAQS: readonly FaqItemData[] = [
  {
    id: "item-1",
    q: "Is this 4-day workshop completely live?",
    a: "Yes. All 4 sessions are taught live on Zoom by Tusar Kumar at 8:30 PM IST, including guided practice and live Q&A.",
  },
  {
    id: "item-2",
    q: "Do I need prior experience in meditation or hypnosis?",
    a: "Not at all. The workshop is designed for complete beginners as well as practitioners who want a structured, authentic foundation.",
  },
  {
    id: "item-3",
    q: "How will I receive the Zoom link after paying?",
    a: "Immediately after registration, you get access to the official WhatsApp batch group where the Zoom link and daily reminders are shared.",
  },
  {
    id: "item-4",
    q: "What if I miss one of the 4 live sessions?",
    a: "We recommend attending live for the energy transmission and Q&A, and our support team on +91 9180489806 can assist you if you have a scheduling conflict.",
  },
  {
    id: "item-5",
    q: "Is Ilmu Gendam & Magnetism safe and ethical?",
    a: "Yes. The practice focuses on self-mastery, inner stillness, clarity, and positive personal presence—never manipulation.",
  },
];

interface Faq05Props {
  faqs?: readonly FaqItemData[];
}

const Faq05 = ({ faqs = DEFAULT_FAQS }: Faq05Props) => {
  return (
    <section
      id="faq-heading"
      data-slot="faq"
      className="border-t border-white/5 py-8 md:py-11"
    >
      <div className="mx-auto grid w-full grid-cols-1 rounded-2xl border border-border bg-[#0d1b38]/75 md:grid-cols-2">
        <div
          data-slot="faq-intro"
          className="flex flex-col gap-4 border-b border-border px-6 pt-10 pb-6 md:border-b-0 md:border-e md:px-10 md:py-14"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#e2c275]">
            faq
          </span>
          <h2 className="font-serif text-4xl font-bold leading-[1.06] tracking-tight text-foreground md:text-5xl">
            Questions, <em className="text-[#f4b942] italic">answered.</em>
          </h2>
          <p className="max-w-sm text-sm text-muted-foreground">
            The things people ask most often before joining the 4-day live
            workshop. Still stuck?
          </p>

          <div className="mt-1 flex flex-col gap-3 rounded-xl border border-[#f4b942]/30 bg-[#f4b942]/10 p-3.5 max-w-sm">
            <p className="text-sm font-semibold text-[#ffe18d]">
              Call or WhatsApp{" "}
              <span className="text-[#f4b942] whitespace-nowrap">
                +91 9180489806
              </span>
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="tel:+919180489806"
                className="inline-flex items-center gap-2 rounded-full border border-[#f4b942]/45 bg-[#0a152e] px-3.5 py-1.5 text-xs font-semibold text-[#f7f4eb] no-underline transition hover:border-[#f4b942] hover:text-[#f4b942]"
              >
                <Phone className="h-3.5 w-3.5 text-[#f4b942]" />
                <span>Call Now</span>
              </a>
              <a
                href="https://wa.me/919180489806"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-[#f4b942]/45 bg-[#0a152e] px-3.5 py-1.5 text-xs font-semibold text-[#f7f4eb] no-underline transition hover:border-[#25D366] hover:bg-[#25D366]/20 hover:text-[#86efac]"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-3.5 w-3.5 fill-[#f4b942] transition group-hover:fill-[#25D366]"
                  aria-hidden="true"
                >
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.77 14.07c-.24.68-1.4 1.3-1.94 1.38-.49.07-1.12.1-1.81-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.19-1.18-1.57-1.18-2.99 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.59.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.42.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.27.1 1.69.8 1.98.94.29.14.48.22.55.34.07.12.07.7-.17 1.38z" />
                </svg>
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        <div
          data-slot="faq-list"
          className="flex flex-col justify-center px-6 py-4 md:px-8"
        >
          <Accordion
            type="single"
            collapsible
            defaultValue={faqs[0]?.id}
            className="w-full"
          >
            {faqs.map((item) => (
              <AccordionItem key={item.id} value={item.id}>
                <AccordionTrigger>{item.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default Faq05;
