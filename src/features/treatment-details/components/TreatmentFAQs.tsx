import { useState } from "react";

import {
    ChevronDown,
    HelpCircle,
} from "lucide-react";

interface TreatmentFAQ {
    question: string;
    answer: string;
}

interface TreatmentFAQsProps {
    faqs?: TreatmentFAQ[] | null;
}

const TreatmentFAQs = ({
    faqs,
}: TreatmentFAQsProps) => {

    const [openFaqIndex, setOpenFaqIndex] =
        useState<number | null>(0);

    if (!faqs?.length) return null;

    const handleToggleFaq = (index: number) => {
        setOpenFaqIndex((prev) =>
            prev === index ? null : index
        );
    };

    return (
        <section
            id="faqs"
            className="w-full bg-white border-y border-slate-200/90 px-3.5 py-5 sm:rounded-2xl sm:border sm:shadow-sm sm:p-6 scroll-mt-24"
        >

            {/* Section Header */}

            <div className="flex items-center justify-between gap-2 mb-4">

                <div className="flex items-center gap-2.5">

                    <span className="w-1 h-5 rounded-full bg-slate-800" />

                    <h2 className="font-serif text-lg sm:text-xl font-bold text-slate-900">

                        Frequently Asked Questions

                    </h2>

                </div>

                <HelpCircle className="w-5 h-5 text-slate-400 shrink-0" />

            </div>

            {/* FAQ Accordion */}

            <div className="space-y-2.5">

                {faqs.map((faq, index) => {

                    const isOpen = openFaqIndex === index;

                    return (

                        <div
                            key={faq.question}
                            className={`rounded-xl border transition-colors ${isOpen
                                ? "border-slate-300 bg-[#F4F7FA]"
                                : "border-slate-200 bg-white"
                                }`}
                        >

                            {/* FAQ Question */}

                            <button
                                type="button"
                                aria-expanded={isOpen}
                                onClick={() => handleToggleFaq(index)}
                                className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left text-xs sm:text-sm font-bold text-slate-900"
                            >

                                <span>{faq.question}</span>

                                <ChevronDown
                                    className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${isOpen
                                        ? "rotate-180 text-[#C81018]"
                                        : ""
                                        }`}
                                />

                            </button>

                            {/* FAQ Answer */}

                            {isOpen && (

                                <div className="px-4 pb-3.5 pt-0.5 text-xs sm:text-[13px] text-slate-600 leading-relaxed border-t border-slate-200/70">

                                    {faq.answer}

                                </div>

                            )}

                        </div>

                    );

                })}

            </div>

        </section>
    );
};

export default TreatmentFAQs;