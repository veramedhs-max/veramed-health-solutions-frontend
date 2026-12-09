import {
    CalendarCheck,
    MessageCircle,
} from "lucide-react";

interface TreatmentMobileActionsProps {
    onConsult: () => void;
    onWhatsApp: (customMessage?: string) => void;
}

const TreatmentMobileActions = ({
    onConsult,
    onWhatsApp,
}: TreatmentMobileActionsProps) => {

    return (
        <div className="md:hidden fixed inset-x-0 bottom-0 z-40 bg-white border-t border-slate-200 px-3.5 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgba(15,23,42,0.08)]">

            <div className="grid grid-cols-2 gap-2.5">

                {/* Book Consultation Button */}

                <button
                    type="button"
                    onClick={onConsult}
                    className="py-2.5 px-3 rounded-full bg-gradient-to-r from-[#D9141C] to-[#B00A11] text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm active:scale-95 transition-all"
                >

                    <CalendarCheck className="w-4 h-4 shrink-0" />

                    <span>Book Consult</span>

                </button>

                {/* WhatsApp Opinion Button */}

                <button
                    type="button"
                    onClick={() => onWhatsApp()}
                    className="py-2.5 px-3 rounded-full bg-white border border-slate-300 text-slate-900 text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm active:scale-95 transition-all"
                >

                    <MessageCircle className="w-4 h-4 text-[#128C7E] shrink-0" />

                    <span>WhatsApp Opinion</span>

                </button>

            </div>

        </div>
    );
};

export default TreatmentMobileActions;