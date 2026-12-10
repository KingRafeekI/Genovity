"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

type Item = { question: string; answer: string };

export function FAQAccordion({ items }: { items: readonly Item[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  return (
    <div className="faq-list">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `faq-panel-${index + 1}`;
        const triggerId = `faq-trigger-${index + 1}`;
        return (
          <section className={`faq-item${isOpen ? " is-open" : ""}`} key={item.question}>
            <h3 className="faq-question">
              <button id={triggerId} type="button" aria-expanded={isOpen} aria-controls={panelId} onClick={() => setOpenIndex(isOpen ? null : index)}>
                <span>{String(index + 1).padStart(2, "0")}</span>{item.question}<ChevronDown aria-hidden="true" />
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={triggerId} hidden={!isOpen} className="faq-answer">
              <p>{item.answer}</p>
            </div>
          </section>
        );
      })}
    </div>
  );
}
