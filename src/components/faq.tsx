import { faqItems } from "@/data/site";

export function FAQ() {
  return (
    <div className="mx-auto max-w-[840px]">
      {faqItems.map((item) => (
        <details key={item.question} className="faq-item group">
          <summary>{item.question}</summary>
          <div className="faq-answer">{item.answer}</div>
        </details>
      ))}
    </div>
  );
}
