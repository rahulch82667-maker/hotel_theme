"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "How do I apply a promotional code to my reservation?",
    answer:
      "When reserving your suite online, enter the corresponding promo code in the booking bar or checkout form. Your package rate and inclusions will automatically calculate before final confirmation.",
  },
  {
    question: "What is the cancellation policy on promotional packages?",
    answer:
      "Direct promotional bookings enjoy flexible cancellation up to 48 hours prior to arrival (or 7 days for Early Bird / Summer peak packages). In the event of date modifications, your deposit transfers seamlessly.",
  },
  {
    question: "How is the resort credit ($50 / $200) applied during my stay?",
    answer:
      "Your resort credit is automatically loaded onto your room folio upon check-in. It can be redeemed across all on-property dining, sunset mixology bars, and signature botanical spa treatments.",
  },
  {
    question: "Can offers be combined with other seasonal discounts?",
    answer:
      "Promotional codes cannot be stacked with other promotional packages, but they do stack with our Casa Cook Circle member privileges (e.g. complimentary room upgrade and late check-out).",
  },
  {
    question: "Are airport transfers included in all packages?",
    answer:
      "Select packages (such as Early Bird 2027 Preview and Presidential Suite reservations) include complimentary luxury private transfers. For other packages, our concierge can arrange seamless chauffeur service at preferred guest rates.",
  },
];

export default function OffersFAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggleFAQ = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section className="offers-faq-section">
      <div className="offers-container">
        <div className="offers-section-header text-center">
          <span className="offers-section-eyebrow">FREQUENTLY ASKED QUESTIONS</span>
          <h2 className="offers-section-title">Everything You Need to Know</h2>
          <p className="offers-section-subtitle">
            Clear guidelines on booking terms, package inclusions, and flexible privileges.
          </p>
        </div>

        <div className="offers-faq-accordion">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                className={`faq-accordion-item ${isOpen ? "is-open" : ""}`}
                key={idx}
              >
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="faq-accordion-trigger"
                  aria-expanded={isOpen}
                >
                  <div className="faq-question-wrap">
                    <HelpCircle size={17} className="gold-icon flex-shrink-0" />
                    <span className="faq-question-text">{faq.question}</span>
                  </div>
                  <ChevronDown
                    size={18}
                    className={`faq-chevron ${isOpen ? "rotate" : ""}`}
                  />
                </button>

                {isOpen && (
                  <div className="faq-accordion-content">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
