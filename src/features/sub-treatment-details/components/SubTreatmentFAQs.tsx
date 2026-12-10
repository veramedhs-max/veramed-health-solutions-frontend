import { memo, useId } from "react";
import { ChevronDown } from "lucide-react";

import type { TreatmentItem } from "@/store/treatmentStore";

interface SubTreatmentFAQsProps {
    faqs: TreatmentItem["faqs"];
    openFaqIndex: number | null;
    onToggleFaq: (index: number) => void;
}

const SubTreatmentFAQs = memo(
    function SubTreatmentFAQs({
        faqs,
        openFaqIndex,
        onToggleFaq,
    }: SubTreatmentFAQsProps) {

        const faqId = useId();

        if (!faqs?.length) return null;

        return (
            <article className="w-full border-y border-slate-200/90 bg-white px-3.5 py-5 sm:rounded-2xl sm:border sm:p-6 sm:shadow-xs">

                {/* Section Eyebrow */}
                <div className="mb-1.5 flex items-center gap-2">

                    <span
                        aria-hidden="true"
                        className="h-[2px] w-5 rounded-full bg-[#C81018]"
                    />

                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#C81018]">
                        Common Questions
                    </span>

                </div>

                {/* Section Heading */}
                <h2 className="mb-3 font-serif text-xl font-bold text-slate-900">
                    Patient FAQs
                </h2>

                {/* FAQ Accordion */}
                <div className="divide-y divide-slate-200/80 border-t border-slate-200/80">

                    {faqs.map((faq, index) => {

                        const isOpen = openFaqIndex === index;

                        const questionId =
                            `${faqId}-question-${index}`;

                        const answerId =
                            `${faqId}-answer-${index}`;

                        return (
                            <div key={`${faq.question}-${index}`}>

                                {/* FAQ Question */}
                                <h3>

                                    <button
                                        id={questionId}
                                        type="button"
                                        aria-expanded={isOpen}
                                        aria-controls={answerId}
                                        onClick={() => onToggleFaq(index)}
                                        className="flex w-full items-center justify-between gap-3 py-3.5 text-left text-[13.5px] font-bold text-slate-900"
                                    >

                                        <span>
                                            {faq.question}
                                        </span>

                                        <ChevronDown
                                            aria-hidden="true"
                                            className={`h-4 w-4 shrink-0 transition-transform duration-200 ${isOpen
                                                    ? "rotate-180 text-[#C81018]"
                                                    : "text-slate-400"
                                                }`}
                                        />

                                    </button>

                                </h3>

                                {/* FAQ Answer */}
                                <div
                                    id={answerId}
                                    aria-labelledby={questionId}
                                    hidden={!isOpen}
                                >

                                    {isOpen && (

                                        <p className="whitespace-pre-line pb-4 text-xs leading-relaxed text-slate-600 sm:text-[13px]">

                                            {faq.answer}

                                        </p>

                                    )}

                                </div>

                            </div>
                        );
                    })}

                </div>

            </article>
        );
    }
);

export default SubTreatmentFAQs;