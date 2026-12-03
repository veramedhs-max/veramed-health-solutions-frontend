import { useEffect, useRef, useState } from "react";
import {
    Building2,
    CalendarCheck,
    MapPin,
    ShieldCheck,
    Stethoscope,
} from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import ConsultationForm from "@/components/ConsultationModal";
import doctorFallbackImg from "@/assets/html study/doctor.jpg";

interface ShowcaseDoctor {
    id: string;
    name: string;
    specialty: string;
    designation: string;
    hospital: string;
    city: string;
    experience: string;
    image: string;
}

const FEATURED_DOCTORS: ShowcaseDoctor[] = [
    {
        id: "featured-0",
        name: "Dr. Naresh Trehan",
        specialty: "Cardiac Surgery, Cardiothoracic & Vascular Surgery",
        designation: "Chairman, Managing Director & Chief Cardiac Surgeon",
        hospital: "Medanta – The Medicity",
        city: "Gurugram",
        experience: "57+ Yrs Exp",
        image:
            "https://res.cloudinary.com/pih3jpx8/image/upload/v1794996759/WhatsApp_Image_2026-11-18_at_11.35.11.jpg",
    },
    {
        id: "featured-1",
        name: "Dr. Aditya Gupta",
        specialty: "Neuro-oncology, CNS Radiosurgery, Neurosurgery",
        designation: "Chairperson - Neurosurgery & CNS Radiosurgery & Co-Chief - Cyberknife Centre",
        hospital: "Artemis Hospitals",
        city: "Gurugram",
        experience: "32+ Yrs Exp",
        image:
            "https://res.cloudinary.com/pih3jpx8/image/upload/v1794997123/WhatsApp_Image_2026-11-18_at_11.41.33.jpg",
    },
    {
        id: "featured-2",
        name: "Dr. Pawan Rawal",
        specialty: "Gastroenterologist",
        designation: "Senior Director",
        hospital: "Medanta – The Medicity.",
        city: "Gurugram",
        experience: "15+ Yrs Exp",
        image:
            "https://res.cloudinary.com/pih3jpx8/image/upload/v1794997109/WhatsApp_Image_2026-11-18_at_11.42.45.jpg",
    },
    {
        id: "featured-3",
        name: "Dr. Giriraj Bora",
        specialty: "Liver Transplant and Hepatology",
        designation: "Chairperson - Liver Transplant & Sr. Consultant - GI & HPB Surgery",
        hospital: "Artemis Hospitals",
        city: "Gurugram",
        experience: "22+ Yrs Exp",
        image:
            "https://res.cloudinary.com/pih3jpx8/image/upload/v1794997096/WhatsApp_Image_2026-11-18_at_11.42.45_1.jpg",
    },
    {
        id: "featured-4",
        name: "Dr. Subhash Gupta",
        specialty: "Liver Transplant Surgeon",
        designation: "Group Chairman – Centre for Liver & Biliary Sciences & GI Surgery, Max Healthcare.",
        hospital: "Max Healthcare",
        city: "Delhi",
        experience: "37+ Yrs Exp",
        image:
            "https://res.cloudinary.com/pih3jpx8/image/upload/v1794997084/WhatsApp_Image_2026-11-18_at_11.45.32.jpg",
    },
    {
        id: "featured-5",
        name: "Dr. Vikas Dua",
        specialty: "Paediatric Hemato-Oncologist",
        designation: "Principal Director & Head - Pediatric Hematology, Hemato Oncology & Bone Marrow Transplant | FMRI",
        hospital: "Fortis Memorial Research Institute",
        city: "Gurugram",
        experience: "15+ Yrs Exp",
        image:
            "https://res.cloudinary.com/pih3jpx8/image/upload/v1794996759/WhatsApp_Image_2026-11-18_at_11.35.11_1.jpg",
    },
    {
        id: "featured-6",
        name: "Dr. Ashok Vaid",
        specialty: "Medical Oncology",
        designation: "Chairman – Medical Oncology & Hematology",
        hospital: "Medanta – The Medicity",
        city: "Gurugram",
        experience: "36+ Yrs Exp",
        image:
            "https://res.cloudinary.com/pih3jpx8/image/upload/v1795072640/WhatsApp_Image_2026-11-18_at_17.54.52.jpg",
    },
    {
        id: "featured-7",
        name: "Dr. Ankur Bahl",
        specialty: "Medical Oncology",
        designation: "Principal Director – Medical Oncology",
        hospital: "Fortis Memorial Research Institute (FMRI)",
        city: "Gurugram",
        experience: "15+ Yrs Exp",
        image:
            "https://res.cloudinary.com/pih3jpx8/image/upload/v1795072640/WhatsApp_Image_2026-11-18_at_17.54.52_1.jpg",
    },
    {
        id: "featured-8",
        name: "	Dr. Vinod Raina",
        specialty: "Medical Oncology",
        designation: "Chairman – Oncosciences",
        hospital: "Fortis Memorial Research Institute (FMRI)",
        city: "Gurugram",
        experience: "40+ Yrs Exp",
        image:
            "https://res.cloudinary.com/pih3jpx8/image/upload/v1795072638/WhatsApp_Image_2026-11-18_at_17.56.46.jpg",
    },
    {
        id: "featured-9",
        name: "Dr. Priya Tiwari",
        specialty: "Medical Oncology",
        designation: "	Senior Consultant – Medical Oncology",
        hospital: "Medanta – The Medicity",
        city: "Gurugram",
        experience: "18+ Yrs Exp",
        image:
            "https://res.cloudinary.com/pih3jpx8/image/upload/v1795072638/WhatsApp_Image_2026-11-18_at_17.59.42.jpg",
    },
    {
        id: "featured-10",
        name: "Dr. Ashok Rajgopal",
        specialty: "Orthopaedics & Joint Replacement Surgeon",
        designation: "Group Chairman – Institute of Musculoskeletal Disorders & Orthopaedics",
        hospital: "Medanta – The Medicity",
        city: "Gurugram",
        experience: "40+ Yrs Exp",
        image:
            "https://res.cloudinary.com/pih3jpx8/image/upload/v1795072636/WhatsApp_Image_2026-11-19_at_11.20.31.jpg",
    },
    {
        id: "featured-11",
        name: "Dr. Sandeep Vaishya",
        specialty: "Neuro & Spine Surgery",
        designation: "Executive Director & HOD – Neurosurgery",
        hospital: "Fortis Memorial Research Institute (FMRI)",
        city: "Gurugram",
        experience: "30+ Yrs Exp",
        image:
            "https://res.cloudinary.com/pih3jpx8/image/upload/v1795072637/WhatsApp_Image_2026-11-18_at_18.01.30.jpg",
    },
    {
        id: "featured-12",
        name: "Dr. Sanjay Gogoi",
        specialty: "Urology, Kidney Transplant & Uro-Oncology",
        designation: "Chairman – Urology, Kidney Transplant & Uro-Oncology",
        hospital: "Medanta – The Medicity",
        city: "Gurugram",
        experience: "35+ Yrs Exp",
        image:
            "https://res.cloudinary.com/pih3jpx8/image/upload/v1795072635/WhatsApp_Image_2026-11-19_at_11.20.32.jpg",
    },
    {
        id: "featured-13",
        name: "Dr. Tejinder Kataria",
        specialty: "Radiation Oncology",
        designation: "Chairperson – Radiation Oncology",
        hospital: "Medanta – The Medicity",
        city: "Gurugram",
        experience: "35+ Yrs Exp",
        image:
            "https://res.cloudinary.com/pih3jpx8/image/upload/v1795072635/WhatsApp_Image_2026-11-19_at_11.20.33.jpg",
    },
    {
        id: "featured-14",
        name: "Dr. Sudhir Dubey",
        specialty: "Neurosurgery",
        designation: "Chairman – Neurosurgery*",
        hospital: "Medanta – The Medicity",
        city: "Gurugram",
        experience: "22+ Yrs Exp",
        image:
            "https://res.cloudinary.com/pih3jpx8/image/upload/v1795072633/WhatsApp_Image_2026-11-19_at_11.20.34.jpg",
    },
    {
        id: "featured-15",
        name: "Dr. Adarsh Chaudhary",
        specialty: "Surgical Gastroenterology",
        designation: "Senior Consultant / Senior Surgeon – Surgical Gastroenterology",
        hospital: "Medanta – The Medicity",
        city: "Gurugram",
        experience: "40+ Yrs Exp",
        image:
            "https://res.cloudinary.com/pih3jpx8/image/upload/v1795072633/WhatsApp_Image_2026-11-19_at_11.20.35.jpg",
    },
    {
        id: "featured-16",
        name: "Dr. Arvinder Singh Soin",
        specialty: "Liver Transplant Surgery",
        designation: "Chairman – Liver Transplant & Regenerative Medicine",
        hospital: "Medanta – The Medicity",
        city: "Gurugram",
        experience: "30+ Yrs Exp",
        image:
            "https://res.cloudinary.com/pih3jpx8/image/upload/v1795072632/WhatsApp_Image_2026-11-19_at_11.20.36.jpg",
    },
    {
        id: "featured-17",
        name: "Dr. Vivek Dahiya",
        specialty: "Orthopaedics",
        designation: "Senior Director – Orthopaedics, Adult Reconstruction Lower Limb",
        hospital: "Medanta – The Medicity",
        city: "Gurugram",
        experience: "23+ Yrs Exp",
        image:
            "https://res.cloudinary.com/pih3jpx8/image/upload/v1795072632/WhatsApp_Image_2026-11-19_at_11.20.37.jpg",
    },

    {
        id: "featured-17",
        name: "Dr. K. K. Handa",
        specialty: "ENT (Otorhinolaryngology)",
        designation: "Chairman – ENT & Head-Neck Surgery",
        hospital: "Medanta – The Medicity",
        city: "Gurugram",
        experience: "36+ Yrs Exp",
        image:
            "https://res.cloudinary.com/pih3jpx8/image/upload/v1795072629/WhatsApp_Image_2026-11-19_at_11.20.38.jpg",
    },
    {
        id: "featured-18",
        name: "Dr. Atma Ram Bansal",
        specialty: "Neurology",
        designation: "Epilepsy Specialist, Neurology",
        hospital: "Medanta – The Medicity",
        city: "Gurugram",
        experience: "12+ Yrs Exp",
        image:
            "https://res.cloudinary.com/pih3jpx8/image/upload/v1795072629/WhatsApp_Image_2026-11-19_at_11.20.39.jpg",
    },
    {
        id: "featured-19",
        name: "Dr. Anil Bhan",
        specialty: "Cardiothoracic & Vascular Surgery",
        designation: "Chairman – Cardiac Surgery",
        hospital: "Medanta – The Medicity",
        city: "Gurugram",
        experience: "40+ Yrs Exp",
        image:
            "https://res.cloudinary.com/pih3jpx8/image/upload/v1795072628/WhatsApp_Image_2026-11-19_at_11.20.41.jpg",
    },
    {
        id: "featured-20",
        name: "	Dr. Arun Garg",
        specialty: "Neurology",
        designation: "Chairman – Neurology",
        hospital: "Medanta – The Medicity",
        city: "Gurugram",
        experience: "33+ Yrs Exp",
        image:
            "https://res.cloudinary.com/pih3jpx8/image/upload/v1795072628/WhatsApp_Image_2026-11-19_at_11.20.40.jpg",
    },
    {
        id: "featured-20",
        name: "Dr. Varun Mittal",
        specialty: "Urology",
        designation: "Head – Kidney Transplant & Associate Chief – Uro-Oncology and Robotic Surgery (Unit I)",
        hospital: "Artemis Hospital",
        city: "Gurugram",
        experience: "20+ Yrs Exp",
        image:
            "https://res.cloudinary.com/pih3jpx8/image/upload/v1795072628/WhatsApp_Image_2026-11-19_at_11.48.31.jpg",
    },
    {
        id: "featured-20",
        name: "Dr. Hemant Sharma",
        specialty: "Orthopaedics",
        designation: "Chairman – Orthopaedics, Joint Replacement & Spine Surgery",
        hospital: "Marengo Asia Hospitals",
        city: "Gurugram",
        experience: "26+ Yrs Exp",
        image:
            "https://res.cloudinary.com/pih3jpx8/image/upload/v1795072628/2.jpg",
    },
    {
        id: "featured-20",
        name: "Dr. Manju Aggarwal",
        specialty: "Nephrology",
        designation: "Chief of Medical Services & Chairperson – Nephrology",
        hospital: "Artemis Hospital",
        city: "Gurugram",
        experience: "35+ Yrs Exp",
        image:
            "https://res.cloudinary.com/pih3jpx8/image/upload/v1795072628/WhatsApp_Image_2026-11-19_at_11.48.47.jpg",
    },
    {
        id: "featured-20",
        name: "Dr. Balbir Singh",
        specialty: "Cardiology",
        designation: "Chairman – Cardiac Sciences / Electrophysiology & Pacing",
        hospital: "Medanta – The Medicity",
        city: "Gurugram",
        experience: "35+ Yrs Exp",
        image:
            "https://res.cloudinary.com/pih3jpx8/image/upload/v1795152943/WhatsApp_Image_2026-11-20_at_06.26.29.jpg",
    },
    {
        id: "featured-20",
        name: "Dr. Anil Saxena",
        specialty: "Cardiology",
        designation: "Director – Cardiology",
        hospital: "Fortis Escorts Heart Institute",
        city: "Okhla, New Delhi",
        experience: "44+ Yrs Exp",
        image:
            "https://res.cloudinary.com/pih3jpx8/image/upload/v1795152943/WhatsApp_Image_2026-11-20_at_06.35.13.jpg",
    },
    {
        id: "featured-20",
        name: "Dr. Jose M. Easow",
        specialty: "Medical Oncology",
        designation: "Director – Medical Oncology, Hematology, BMT & Cellular Therapy",
        hospital: "Apollo Proton Cancer Centre",
        city: "Chennai, Tamil Nadu",
        experience: "30+ Yrs Exp",
        image:
            "https://res.cloudinary.com/pih3jpx8/image/upload/v1795152943/WhatsApp_Image_2026-11-20_at_07.11.19.jpg",
    },
    {
        id: "featured-20",
        name: "Dr. Soumya Bhattacharya",
        specialty: "Hematology",
        designation: "Senior Consultant – Hematology / Hemato-Oncology",
        hospital: "Apollo Cancer Centre",
        city: "Kolkata, West Bengal",
        experience: "25+ Yrs Exp",
        image:
            "https://res.cloudinary.com/pih3jpx8/image/upload/v1795152943/WhatsApp_Image_2026-11-20_at_07.11.20.jpg",
    },
    {
        id: "featured-20",
        name: "Dr. Z. S. Meharwal",
        specialty: "Cardiac Surgery",
        designation: "Executive Director & Head – Cardiovascular and Thoracic Surger",
        hospital: "Fortis Escorts Heart Institute",
        city: "New Delhi, India",
        experience: "40+ Yrs Exp",
        image:
            "https://res.cloudinary.com/pih3jpx8/image/upload/v1795152943/WhatsApp_Image_2026-11-20_at_06.35.14.jpg",
    },
    {
        id: "featured-20",
        name: "Dr. Shishir Seth",
        specialty: "Hematology",
        designation: "Senior Consultant – Hematology",
        hospital: "Indraprastha Apollo Hospitals",
        city: "Sarita Vihar, New Delhi",
        experience: "20+ Yrs Exp",
        image:
            "https://res.cloudinary.com/pih3jpx8/image/upload/v1795152942/WhatsApp_Image_2026-11-20_at_07.11.21.jpg",
    },
    {
        id: "featured-32",
        name: "Dr. Deepak Sarin",
        specialty: "Surgical Oncology",
        designation: "Director – Head & Neck Surgery",
        hospital: "Medanta – The Medicity",
        city: "Gurugram",
        experience: "31+ Yrs Exp",
        image:
            "https://res.cloudinary.com/pih3jpx8/image/upload/v1795257170/WhatsApp_Image_2026-11-20_at_19.01.49.jpg",
    },
    {
        id: "featured-33",
        name: "Prof. (Dr.) Atul Sharma",
        specialty: "Medical Oncology",
        designation: "Chairman – Medical Oncology",
        hospital: "Max Healthcare",
        city: "Saket, Lajpat Nagar, New Delhi",
        experience: "35+ Yrs Exp",
        image:
            "https://res.cloudinary.com/pih3jpx8/image/upload/v1795257169/WhatsApp_Image_2026-11-20_at_19.37.56.jpg",
    },
    {
        id: "featured-34",
        name: "Dr. I. P. S. Oberoi",
        specialty: "Orthopaedics",
        designation: "Chairperson – Orthopaedics Program & Chief – Robotic Joint Replacement & Arthroscopy Surgery",
        hospital: "Artemis Hospital",
        city: "Gurugram",
        experience: "33+ Yrs Exp",
        image:
            "https://res.cloudinary.com/pih3jpx8/image/upload/v1795257170/WhatsApp_Image_2026-11-20_at_19.01.48.jpg",
    },
    {
        id: "featured-35",
        name: "Dr. Rayaz Ahmed",
        specialty: "Hematology",
        designation: "Vice Chairman – Haematology & Bone Marrow Transplant",
        hospital: "Max Super Speciality Hospital",
        city: "Saket, New Delhi",
        experience: "20+ Yrs Exp",
        image:
            "https://res.cloudinary.com/pih3jpx8/image/upload/v1795257170/WhatsApp_Image_2026-11-20_at_19.01.49_1.jpg",
    },
    {
        id: "featured-36",
        name: "Dr. Sanjay Sachdeva",
        specialty: "Cochlear Implant & Skull Base Surgery",
        designation: "Chairman – ENT",
        hospital: "Max Super Speciality Hospital",
        city: "Saket, New Delhi",
        experience: "40+ Yrs Exp",
        image:
            "https://res.cloudinary.com/pih3jpx8/image/upload/v1795257169/WhatsApp_Image_2026-11-20_at_19.01.48_2.jpg",
    },
    {
        id: "featured-37",
        name: "Dr. Biswajyoti Hazarika",
        specialty: "Surgical Oncology",
        designation: "Principal Director – Surgical Oncology",
        hospital: "Fortis Memorial Research Institute (FMRI)",
        city: "Gurugram, Haryana",
        experience: "25+ Yrs Exp",
        image:
            "https://res.cloudinary.com/pih3jpx8/image/upload/v1795257170/WhatsApp_Image_2026-11-20_at_19.01.48_3.jpg",
    },
    {
        id: "featured-38",
        name: "",
        specialty: "",
        designation: "",
        hospital: "",
        city: "",
        experience: "",
        image:
            "https://res.cloudinary.com/pih3jpx8/image/upload/v1795257169/WhatsApp_Image_2026-11-20_at_19.01.48_1.jpg",
    },
    {
        id: "featured-39",
        name: "Dr. Harshavardhan Hegde",
        specialty: "Orthopaedics",
        designation: "Principal Director – Orthopaedics & Joint Replacement, Spine Surgery",
        hospital: "Max Smart Super Speciality Hospital",
        city: "New Delhi",
        experience: "40+ Yrs Exp",
        image:
            "https://res.cloudinary.com/pih3jpx8/image/upload/v1795257169/WhatsApp_Image_2026-11-20_at_19.37.57.jpg",
    },
    {
        id: "featured-40",
        name: "Dr. Raghuram K",
        specialty: "Surgical Oncology",
        designation: "Senior Director – Surgical Oncology",
        hospital: "Max Smart Super Speciality Hospital",
        city: "New Delhi",
        experience: "20+ Yrs Exp",
        image:
            "https://res.cloudinary.com/pih3jpx8/image/upload/v1795257169/WhatsApp_Image_2026-11-20_at_19.08.40.jpg",
    },
    {
        id: "featured-41",
        name: "Dr. Dinesh Khullar",
        specialty: "Nephrology",
        designation: "Group Chairman – Nephrology & Renal Transplant Medicine",
        hospital: "Max Healthcare",
        city: "New Delhi",
        experience: "33+ Yrs Exp",
        image:
            "https://res.cloudinary.com/pih3jpx8/image/upload/v1795257169/WhatsApp_Image_2026-11-20_at_19.38.15_1.jpg",
    },
    {
        id: "featured-42",
        name: "Dr. Dharma Choudhary",
        specialty: "Hematology",
        designation: "Chairman – Centre for Bone Marrow Transplant",
        hospital: "BLK-Max Super Speciality Hospital",
        city: "New Delhi",
        experience: "23+ Yrs Exp",
        image:
            "https://res.cloudinary.com/pih3jpx8/image/upload/v1795257168/WhatsApp_Image_2026-11-20_at_19.38.16.jpg",
    },
    {
        id: "featured-43",
        name: "Dr. Anant Kumar",
        specialty: "Urology, Kidney Transplant, Uro-Oncology & Robotic Surgery ",
        designation: "Chairman – Urology, Renal Transplant & Robotics, Max Saket Complex; Uro-Oncology, Max Saket",
        hospital: "Max Healthcare",
        city: "New Delhi",
        experience: "39+ Yrs Exp",
        image:
            "https://res.cloudinary.com/pih3jpx8/image/upload/v1795257168/WhatsApp_Image_2026-11-20_at_19.38.15.jpg",
    },
    {
        id: "featured-44",
        name: "Dr. (Prof.) Daljit Singh",
        specialty: "Neurosurgery",
        designation: "Vice Chairman & HOD – Neurosurgery; Unit Head – Neuro Intervention",
        hospital: "Max Smart Super Speciality Hospital",
        city: "Saket, New Delhi",
        experience: "32+ Yrs Exp",
        image:
            "https://res.cloudinary.com/pih3jpx8/image/upload/v1795257168/WhatsApp_Image_2026-11-21_at_02.30.48.jpg",
    },
    {
        id: "featured-45",
        name: "Dr. Shafiq Ahmed",
        specialty: "Urology",
        designation: "Senior Director – Urology, Andrology & Renal Transplant",
        hospital: "BLK-Max Super Speciality Hospital",
        city: "Pusa Road, New Delhi",
        experience: "20+ Yrs Exp",
        image:
            "https://res.cloudinary.com/pih3jpx8/image/upload/v1795257168/WhatsApp_Image_2026-11-20_at_19.38.16_1.jpg",
    },
    {
        id: "featured-46",
        name: "Dr. Rajesh Kumar Ahlawat",
        specialty: "Urology",
        designation: "Group Chairman – Urology; Chairman – Centre of Excellence for Prostate & Urological Cancers",
        hospital: "Max Super Speciality Hospital",
        city: "noida, Uttar Pardesh",
        experience: "41+ Yrs Exp",
        image:
            "https://res.cloudinary.com/pih3jpx8/image/upload/v1795257168/WhatsApp_Image_2026-11-20_at_19.38.15_2.jpg",
    },





];

const AUTO_SCROLL_INTERVAL_MS = 3500;

const MobileDoctorShowcase = () => {
    const slides = FEATURED_DOCTORS;
    const [activeIndex, setActiveIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const touchStartXRef = useRef<number | null>(null);
    const touchStartYRef = useRef<number | null>(null);
    const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const scrollToSlide = (index: number) => {
        const total = slides.length;
        setActiveIndex(((index % total) + total) % total);
    };
    useEffect(() => {
        if (isPaused || slides.length <= 1) return;
        const timer = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % slides.length);
        }, AUTO_SCROLL_INTERVAL_MS);

        return () => clearInterval(timer);
    }, [isPaused, slides.length]);

    useEffect(() => {
        return () => {
            if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
        };
    }, []);

    const pauseBriefly = () => {
        setIsPaused(true);
        if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
        resumeTimerRef.current = setTimeout(() => {
            setIsPaused(false);
        }, 4500);
    };

    const handleTouchStart = (e: React.TouchEvent) => {
        touchStartXRef.current = e.touches[0].clientX;
        touchStartYRef.current = e.touches[0].clientY;
        setIsPaused(true);
    };

    const handleTouchEnd = (e: React.TouchEvent) => {
        if (touchStartXRef.current !== null && touchStartYRef.current !== null) {
            const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
            const deltaY = e.changedTouches[0].clientY - touchStartYRef.current;
            if (Math.abs(deltaX) > 30 && Math.abs(deltaX) > Math.abs(deltaY)) {
                if (deltaX < 0) {
                    scrollToSlide(activeIndex + 1);
                } else {
                    scrollToSlide(activeIndex - 1);
                }
            }
        }
        touchStartXRef.current = null;
        touchStartYRef.current = null;
        pauseBriefly();
    };

    return (
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
            <section
                aria-label="Featured Doctors Showcase"
                className="w-full bg-[#F8FAFC] pt-6 pb-5 px-3.5 border-t border-slate-200/80 font-sans select-none"
            >
                <div className="flex items-end justify-between gap-2 mb-3.5">
                    <div>
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white border border-slate-200 shadow-2xs mb-1.5">
                            <ShieldCheck className="w-3 h-3 text-[#E00F15]" />
                            <span className="text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#16324F]">
                                Featured Medical Panel
                            </span>
                        </div>
                        <h2 className="text-[20px] leading-[1.2] font-bold tracking-tight text-[#0F2942]">
                            India’s Renowned{" "}
                            <span className="text-blue-600">Doctors</span>
                        </h2>
                    </div>

                    <span className="text-[11px] font-bold tabular-nums text-slate-500 bg-white border border-slate-200 px-2.5 py-1 rounded-full shadow-2xs shrink-0">
                        {String(activeIndex + 1).padStart(2, "0")} /{" "}
                        {String(slides.length).padStart(2, "0")}
                    </span>
                </div>
                <div
                    onTouchStart={handleTouchStart}
                    onTouchEnd={handleTouchEnd}
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                    className="relative rounded-[15px] overflow-hidden border-2 border-[#128C7E] bg-slate-900 shadow-[0_14px_34px_-10px_rgba(15,41,66,0.28)] touch-pan-y"
                >
                    <div
                        style={{ transform: `translateX(-${activeIndex * 100}%)` }}
                        className="flex w-full transition-transform duration-500 ease-out will-change-transform"
                    >
                        {slides.map((doctor, index) => (
                            <article
                                key={`${doctor.id}-${index}`}
                                className="relative w-full shrink-0 aspect-[4/5] max-h-[430px] overflow-hidden bg-slate-900"
                            >
                                <img
                                    src={doctor.image}
                                    alt={doctor.name}
                                    loading="lazy"
                                    onError={(e) => {
                                        (e.currentTarget as HTMLImageElement).src =
                                            doctorFallbackImg;
                                    }}
                                    className="absolute inset-0 w-full h-full object-cover object-top"
                                />
                                <div
                                    aria-hidden="true"
                                    className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-slate-950/55 via-slate-950/15 to-transparent"
                                />
                                <div
                                    aria-hidden="true"
                                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[46%] bg-gradient-to-t from-[#081524] via-[#081524]/70 to-transparent"
                                />
                                <div className="relative z-10 flex items-center justify-between gap-2 p-3">
                                    <span
                                        title={doctor.specialty}
                                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-sm text-[#16324F] text-[10px] font-bold shadow-sm max-w-[64%] min-w-0"
                                    >
                                        <Stethoscope className="w-3 h-3 text-[#E00F15] shrink-0" />
                                        <span className="truncate">
                                            {doctor.specialty.trim().split(/\s+/).length > 3
                                                ? `${doctor.specialty.trim().split(/\s+/).slice(0, 3).join(" ").replace(/[,;]+$/, "")}...`
                                                : doctor.specialty}
                                        </span>
                                    </span>

                                    {doctor.experience && (
                                        <span className="px-2.5 py-1 rounded-full bg-[#0F2942]/85 backdrop-blur-md border border-white/20 text-white text-[10px] font-semibold shadow-sm shrink-0">
                                            {doctor.experience}
                                        </span>
                                    )}
                                </div>
                                <div className="absolute inset-x-0 bottom-0 z-10 p-4 flex items-end justify-between gap-3">
                                    <div className="min-w-0 flex-1">
                                        <h3 className="text-[19px] font-bold text-white leading-tight truncate drop-shadow-xs">
                                            {doctor.name}
                                        </h3>
                                        <p className="text-[11.5px] font-medium text-cyan-200 leading-snug line-clamp-1 mt-0.5">
                                            {doctor.designation}
                                        </p>

                                        <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[10.5px] text-white/85">
                                            <span className="inline-flex items-center gap-1 truncate max-w-full">
                                                <Building2 className="w-3 h-3 text-cyan-300 shrink-0" />
                                                <span className="truncate">{doctor.hospital}</span>
                                            </span>
                                            {doctor.city && (
                                                <span className="inline-flex items-center gap-0.5 text-white/75 shrink-0">
                                                    <MapPin className="w-3 h-3 text-rose-300 shrink-0" />
                                                    <span>{doctor.city}</span>
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => setIsModalOpen(true)}
                                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-slate-50 text-[#16324F] text-[11px] font-bold shadow-md active:scale-95 transition-all shrink-0"
                                    >
                                        <CalendarCheck className="w-3.5 h-3.5 text-[#E00F15]" />
                                        <span>Consult</span>
                                    </button>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>

                <div
                    role="tablist"
                    aria-label="Featured doctors slides"
                    className="mt-3 flex items-center justify-center gap-1.5"
                >
                    {slides.map((doctor, index) => {
                        const isActive = index === activeIndex;
                        return (
                            <button
                                key={`${doctor.id}-dot-${index}`}
                                type="button"
                                role="tab"
                                aria-selected={isActive}
                                aria-label={`View ${doctor.name}`}
                                onClick={() => {
                                    pauseBriefly();
                                    scrollToSlide(index);
                                }}
                                className={`h-1.5 rounded-full transition-all duration-300 ${isActive
                                    ? "w-6 bg-[#16324F]"
                                    : "w-1.5 bg-slate-300 hover:bg-slate-400"
                                    }`}
                            />
                        );
                    })}
                </div>
            </section>

            {/* Consultation Modal */}
            <DialogContent className="sm:max-w-[480px] max-w-[94vw] rounded-2xl p-0 border-none overflow-hidden">
                <ConsultationForm onSuccess={() => setIsModalOpen(false)} />
            </DialogContent>
        </Dialog>
    );
};

export default MobileDoctorShowcase;
