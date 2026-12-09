interface SectionLink {
    id: string;
    label: string;
}

interface TreatmentSectionNavProps {
    sections: SectionLink[];
}

const TreatmentSectionNav = ({
    sections,
}: TreatmentSectionNavProps) => {

    if (!sections.length) return null;

    return (
        <nav
            aria-label="Treatment Page Sections"
            className="max-w-6xl mx-auto px-3.5 sm:px-6 mt-4 mb-4 sm:mt-5 sm:mb-5"
        >

            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">

                {sections.map((section) => (

                    <a
                        key={section.id}
                        href={`#${section.id}`}
                        className="px-3.5 py-1.5 rounded-full bg-white border border-slate-200 hover:border-[#C81018]/60 hover:text-[#C81018] text-xs font-semibold text-slate-800 whitespace-nowrap shadow-sm transition-colors shrink-0"
                    >

                        {section.label}

                    </a>

                ))}

            </div>

        </nav>
    );
};

export default TreatmentSectionNav;