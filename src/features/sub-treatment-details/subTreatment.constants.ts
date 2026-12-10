import {
    FileCheck2,
    PlaneTakeoff,
    ShieldCheck,
} from "lucide-react";

// Default WhatsApp number
export const DEFAULT_WHATSAPP_NUMBER = "919953306560";

// Pre-travel patient preparation checklist
export const PRE_TRAVEL_CHECKLIST = [
    {
        title: "Medical Reports & Imaging",
        detail: "Recent scans, biopsy/lab results, and current prescription summary for specialist review.",
        Icon: FileCheck2,
    },
    {
        title: "Medical Visa & Invitation",
        detail: "Official hospital visa invitation letter issued within 24 hours after passport copy submission.",
        Icon: PlaneTakeoff,
    },
    {
        title: "On-Ground Care Coordinator",
        detail: "Airport pickup, interpreter support, priority admission, and direct hospital billing.",
        Icon: ShieldCheck,
    },
] as const;

// Specialty keyword matching rules
export const SPECIALTY_KEYWORD_RULES: ReadonlyArray<{
    readonly pattern: RegExp;
    readonly specialtySlugs: readonly string[];
}> = [
        {
            pattern: /surgical[-\s]+oncolog|breast[-\s]+cancer|tumor[-\s]+resection|hpb[-\s]+cancer/i,
            specialtySlugs: ["surgical-oncologist", "oncologist"],
        },
        {
            pattern: /haemato|hemato|bone[-\s]+marrow|leukemia|lymphoma/i,
            specialtySlugs: ["haematologist", "oncologist"],
        },
        {
            pattern: /radiation[-\s]+oncolog/i,
            specialtySlugs: ["oncologist", "radiologist"],
        },
        {
            pattern: /oncolog|cancer|immunotherap|chemotherap/i,
            specialtySlugs: ["oncologist", "surgical-oncologist"],
        },
        {
            pattern: /transplant/i,
            specialtySlugs: ["transplant-surgeon"],
        },
        {
            pattern: /vascular[-\s]+surg/i,
            specialtySlugs: [
                "vascular-surgeon",
                "cardiothoracic-surgeon",
            ],
        },
        {
            pattern: /cardiac[-\s]+surg|open[-\s]+heart|bypass|valve[-\s]+surg/i,
            specialtySlugs: [
                "cardiothoracic-surgeon",
                "cardiologist",
            ],
        },
        {
            pattern: /cardiol|angioplast|electrophysiol|heart/i,
            specialtySlugs: [
                "cardiologist",
                "cardiothoracic-surgeon",
            ],
        },
        {
            pattern: /liver|pancrea|biliar|hpb|portal[-\s]+hypertension|gastro|bariatric/i,
            specialtySlugs: [
                "gastroenterologist",
                "transplant-surgeon",
            ],
        },
        {
            pattern: /gynaecol|gynecol|urogynecol|female[-\s]+urolog|ivf/i,
            specialtySlugs: ["gynaecologist", "urologist"],
        },
        {
            pattern: /paediatric|pediatric/i,
            specialtySlugs: ["paediatrician"],
        },
        {
            pattern: /kidney[-\s]+stone|prostate|bladder|ureter|urethra|androlog|urolog/i,
            specialtySlugs: ["urologist", "nephrologist"],
        },
        {
            pattern: /kidney|renal|nephrol/i,
            specialtySlugs: [
                "nephrologist",
                "transplant-surgeon",
            ],
        },
        {
            pattern: /neuro[-\s]*surg|spine|brain/i,
            specialtySlugs: ["neurosurgeon", "neurologist"],
        },
        {
            pattern: /neurolog/i,
            specialtySlugs: ["neurologist", "neurosurgeon"],
        },
        {
            pattern: /orthopaed|orthoped|joint|knee|hip/i,
            specialtySlugs: ["orthopaedic-surgeon"],
        },
        {
            pattern: /lung|pulmon/i,
            specialtySlugs: [
                "pulmonologist",
                "transplant-surgeon",
            ],
        },
        {
            pattern: /cochlear|ent|ear|hearing/i,
            specialtySlugs: ["ent-surgeon"],
        },
        {
            pattern: /eye|cornea|ophthal/i,
            specialtySlugs: ["ophthalmologist"],
        },
    ];

// Hospital quotation card benefits
export const HOSPITAL_QUOTE_BENEFITS = [
    "Written doctor opinion within 24 hours",
    "Compare Medanta, Artemis, FMRI & Max",
    "Zero facilitation fee — pay hospital directly",
] as const;

// Treatment error messages
export const SUB_TREATMENT_ERRORS = {
    NO_TREATMENT: "No treatment specified.",

    LOAD_FAILED:
        "The requested procedure details could not be loaded.",

    NOT_FOUND:
        "We couldn't find the requested treatment details.",
} as const;