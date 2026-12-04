// import { Link } from "react-router-dom";
// import {
//   Mail,
//   Phone,
//   MapPin,
//   Globe,
//   ChevronRight,
//   ShieldCheck,
//   MessageCircle,
// } from "lucide-react";
// import logo from "@/assets/logoImage-red.png";

// const QUICK_LINKS = [
//   { name: "Doctors & Faculty", link: "/#specialists" },
//   { name: "Treatments", link: "/treatments" },
//   { name: "Patient Stories", link: "/#patient-stories" },
//   { name: "Patient Gallery", link: "/patients-gallery" },
//   { name: "Contact Us", link: "/contact" },
// ];

// const KEY_SERVICES = [
//   { name: "Treatment Planning", link: "/treatment-planning" },
//   { name: "Visa & Travel Logistics", link: "/visa-travel" },
//   { name: "Cultural Support", link: "/culture-language-support" },
//   { name: "Post-Treatment Care", link: "/post-treatment" },
// ];

// const MAPS_URL =
//   "https://www.google.com/maps/dir//3060-P,+near+ambedkar+chowk,+Samaspur+Village,+Sector+46,+Gurugram,+Samaspur,+Haryana+122003";

// const MobileFooter = () => {
//   const handleWhatsApp = () => {
//     const text = encodeURIComponent(
//       "Hello Veramed Health Solutions, I would like assistance with medical treatment in India."
//     );
//     window.open(
//       `https://wa.me/919953306560?text=${text}`,
//       "_blank",
//       "noopener,noreferrer"
//     );
//   };

//   return (
//     <footer className="relative bg-white text-slate-900 border-t border-slate-200 pt-8 pb-[max(2rem,env(safe-area-inset-bottom))] overflow-hidden font-sans">
//       {/* Decorative Top Crimson Accent Bar */}
//       <div className="absolute top-0 left-0 w-full h-1 bg-[#128C7E]" />

//       {/* Subtle Warm Ambient Tint */}
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute -top-12 -right-12 w-52 h-52 bg-[#128C7E] rounded-full blur-3xl"
//       />

//       <div className="relative z-10 px-4 space-y-6">
//         {/* ===================================================================
//             1. COMPANY BRAND LOGO & CERTIFICATION
//         ==================================================================== */}
//         <div className="space-y-3">
//           <div className="flex items-center justify-between gap-2">
//             <Link to="/" className="flex items-center shrink-0">
//               <img
//                 src={logo}
//                 alt="Veramed Health Solutions"
//                 className="h-9 w-auto object-contain"
//               />
//             </Link>

//             <div className="inline-flex items-center px-2.5 py-1 bg-emerald-50 border border-emerald-200/80 rounded-full shrink-0">
//               <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 mr-1.5 shrink-0" />
//               <span className="text-[10px] font-bold text-emerald-800">
//                 ISO Certified Partner
//               </span>
//             </div>
//           </div>

//           <p className="text-slate-600 leading-relaxed text-xs">
//             Your trusted partner in global healthcare, facilitating world-class
//             medical treatments abroad with comprehensive support since 2016.
//           </p>
//         </div>

//         {/* ===================================================================
//             2. QUICK LINKS & KEY SERVICES (2-Column Mobile Grid)
//         ==================================================================== */}
//         <div className="grid grid-cols-2 gap-5 pt-4 border-t border-slate-200/80">
//           <div>
//             <h4 className="text-xs font-extrabold uppercase tracking-wider mb-3 text-slate-900 border-b-2 border-[#C81018]/70 pb-1 inline-block">
//               Quick Links
//             </h4>
//             <ul className="space-y-2.5">
//               {QUICK_LINKS.map((item) => (
//                 <li key={item.name}>
//                   {item.link.includes("#") ? (
//                     <a
//                       href={item.link}
//                       className="flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-[#C81018] transition-colors"
//                     >
//                       <ChevronRight className="w-3 h-3 text-[#C81018] shrink-0" />
//                       <span>{item.name}</span>
//                     </a>
//                   ) : (
//                     <Link
//                       to={item.link}
//                       className="flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-[#C81018] transition-colors"
//                     >
//                       <ChevronRight className="w-3 h-3 text-[#C81018] shrink-0" />
//                       <span>{item.name}</span>
//                     </Link>
//                   )}
//                 </li>
//               ))}
//             </ul>
//           </div>

//           <div>
//             <h4 className="text-xs font-extrabold uppercase tracking-wider mb-3 text-slate-900 border-b-2 border-[#C81018]/70 pb-1 inline-block">
//               Key Services
//             </h4>
//             <ul className="space-y-2.5">
//               {KEY_SERVICES.map((item) => (
//                 <li key={item.name}>
//                   <Link
//                     to={item.link}
//                     className="flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-[#C81018] transition-colors"
//                   >
//                     <ChevronRight className="w-3 h-3 text-[#C81018] shrink-0" />
//                     <span>{item.name}</span>
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </div>

//         {/* ===================================================================
//             3. GET IN TOUCH (Clean #F4F7FA Cards)
//         ==================================================================== */}
//         <div className="pt-4 border-t border-slate-200/80">
//           <h4 className="text-xs font-extrabold uppercase tracking-wider mb-3 text-slate-900 border-b-2 border-[#C81018]/70 pb-1 inline-block">
//             Get in Touch
//           </h4>

//           <div className="grid grid-cols-1 gap-2">
//             <div className="grid grid-cols-2 gap-2">
//               <a
//                 href="tel:+919953306560"
//                 className="flex items-center gap-2.5 p-2.5 rounded-xl bg-[#F4F7FA] border border-slate-200/90 hover:border-[#C81018]/40 active:scale-[0.98] transition-all"
//               >
//                 <div className="p-2 bg-rose-50 border border-rose-200/70 rounded-lg text-[#C81018] shrink-0">
//                   <Phone className="w-4 h-4" />
//                 </div>
//                 <div className="min-w-0">
//                   <span className="block text-[9.5px] uppercase tracking-wider text-slate-500 font-bold">
//                     Call Desk
//                   </span>
//                   <span className="block text-[11px] font-bold text-slate-900 truncate">
//                     +91-9953306560
//                   </span>
//                 </div>
//               </a>

//               <button
//                 type="button"
//                 onClick={handleWhatsApp}
//                 className="flex items-center gap-2.5 p-2.5 rounded-xl bg-[#F4F7FA] border border-slate-200/90 hover:border-emerald-300 active:scale-[0.98] transition-all text-left"
//               >
//                 <div className="p-2 bg-emerald-50 border border-emerald-200/70 rounded-lg text-[#128C7E] shrink-0">
//                   <MessageCircle className="w-4 h-4" />
//                 </div>
//                 <div className="min-w-0">
//                   <span className="block text-[9.5px] uppercase tracking-wider text-slate-500 font-bold">
//                     WhatsApp
//                   </span>
//                   <span className="block text-[11px] font-bold text-slate-900 truncate">
//                     24/7 Care Chat
//                   </span>
//                 </div>
//               </button>
//             </div>

//             <a
//               href="mailto:veramedhs@gmail.com"
//               className="flex items-center gap-3 p-2.5 rounded-xl bg-[#F4F7FA] border border-slate-200/90 hover:border-[#C81018]/40 transition-colors"
//             >
//               <div className="p-2 bg-white border border-slate-200 rounded-lg text-[#C81018] shrink-0">
//                 <Mail className="w-4 h-4" />
//               </div>
//               <span className="text-xs font-medium text-slate-800 truncate">
//                 veramedhs@gmail.com
//               </span>
//             </a>

//             <a
//               href={MAPS_URL}
//               target="_blank"
//               rel="noopener noreferrer"
//               className="flex items-center gap-3 p-2.5 rounded-xl bg-[#F4F7FA] border border-slate-200/90 hover:border-[#C81018]/40 transition-colors"
//             >
//               <div className="p-2 bg-white border border-slate-200 rounded-lg text-[#C81018] shrink-0">
//                 <MapPin className="w-4 h-4" />
//               </div>
//               <span className="text-xs font-medium text-slate-800">
//                 Sec-46, Gurugram, Haryana, India
//               </span>
//             </a>

//             <div className="flex items-center gap-2.5 px-2 pt-1 text-slate-600">
//               <Globe className="w-4 h-4 text-[#128C7E] shrink-0" />
//               <span className="text-xs font-semibold">
//                 24/7 Global Patient Support
//               </span>
//             </div>
//           </div>
//         </div>

//         {/* ===================================================================
//             4. BOTTOM LEGAL & COPYRIGHT BAR
//         ==================================================================== */}
//         <div className="border-t border-slate-200 pt-4 space-y-2.5 text-center">
//           <div className="flex flex-wrap justify-center gap-x-5 gap-y-1.5 text-[11px] font-medium text-slate-600">
//             <Link to="/privacy-policy" className="hover:text-[#C81018]">
//               Privacy Policy
//             </Link>
//             <Link to="/terms-and-condition" className="hover:text-[#C81018]">
//               Terms of Service
//             </Link>
//             <Link to="/medical-desclaimar" className="hover:text-[#C81018]">
//               Medical Disclaimer
//             </Link>
//           </div>

//           <p className="text-slate-500 text-[11px]">
//             © {new Date().getFullYear()} Veramed Health Solutions | Founded by
//             Shah Fahad
//           </p>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default MobileFooter;



import { Link } from "react-router-dom";
import {
  Mail,
  Phone,
  MapPin,
  Globe,
  ChevronRight,
  ShieldCheck,
  MessageCircle,
} from "lucide-react";
import logo from "@/assets/logoImage-red.png";

const QUICK_LINKS = [
  { name: "Doctors & Faculty", link: "/#specialists" },
  { name: "Treatments", link: "/treatments" },
  { name: "Patient Stories", link: "/#patient-stories" },
  { name: "Patient Gallery", link: "/patients-gallery" },
  { name: "Contact Us", link: "/contact" },
];

const KEY_SERVICES = [
  { name: "Treatment Planning", link: "/treatment-planning" },
  { name: "Visa & Travel Logistics", link: "/visa-travel" },
  { name: "Cultural Support", link: "/culture-language-support" },
  { name: "Post-Treatment Care", link: "/post-treatment" },
];

const MAPS_URL =
  "https://www.google.com/maps/dir//3060-P,+near+ambedkar+chowk,+Samaspur+Village,+Sector+46,+Gurugram,+Samaspur,+Haryana+122003";

const MobileFooter = () => {
  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      "Hello Veramed Health Solutions, I would like assistance with medical treatment in India."
    );

    window.open(
      `https://wa.me/919953306560?text=${text}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <footer className="relative bg-white text-slate-900 border-t border-slate-200 pt-8 pb-[max(2rem,env(safe-area-inset-bottom))] overflow-hidden font-sans">

      {/* Top Crimson Accent Bar */}
      <div className="absolute top-0 left-0 w-full h-1 bg-[#C81018]" />

      {/* 1. Original Upper Right Teal Gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-12 w-52 h-52 bg-[#128C7E] rounded-full blur-3xl"
      />

      {/* 2. Middle Red Gradient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-[radial-gradient(circle,rgba(200,16,24,0.12)_0%,rgba(200,16,24,0.05)_45%,transparent_75%)] blur-3xl"
      />

      {/* 3. Original Bottom Left Red Gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -left-16 w-64 h-64 rounded-full bg-[radial-gradient(circle,rgba(200,16,24,0.22)_0%,rgba(200,16,24,0.10)_40%,transparent_75%)] blur-2xl"
      />

      <div className="relative z-10 px-4 space-y-6">

        {/* 1. COMPANY BRAND LOGO & CERTIFICATION */}
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <Link to="/" className="flex items-center shrink-0">
              <img
                src={logo}
                alt="Veramed Health Solutions"
                className="h-9 w-auto object-contain"
              />
            </Link>

            <div className="inline-flex items-center px-2.5 py-1 bg-emerald-50 border border-emerald-200/80 rounded-full shrink-0">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 mr-1.5 shrink-0" />
              <span className="text-[10px] font-bold text-emerald-800">
                ISO Certified Partner
              </span>
            </div>
          </div>

          <p className="text-slate-600 leading-relaxed text-xs">
            Your trusted partner in global healthcare, facilitating world-class
            medical treatments abroad with comprehensive support since 2016.
          </p>
        </div>

        {/* 2. QUICK LINKS & KEY SERVICES */}
        <div className="grid grid-cols-2 gap-5 pt-4 border-t border-slate-200/80">
          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-wider mb-3 text-slate-900 border-b-2 border-[#C81018]/70 pb-1 inline-block">
              Quick Links
            </h4>

            <ul className="space-y-2.5">
              {QUICK_LINKS.map((item) => (
                <li key={item.name}>
                  {item.link.includes("#") ? (
                    <a
                      href={item.link}
                      className="flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-[#C81018] transition-colors"
                    >
                      <ChevronRight className="w-3 h-3 text-[#C81018] shrink-0" />
                      <span>{item.name}</span>
                    </a>
                  ) : (
                    <Link
                      to={item.link}
                      className="flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-[#C81018] transition-colors"
                    >
                      <ChevronRight className="w-3 h-3 text-[#C81018] shrink-0" />
                      <span>{item.name}</span>
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-wider mb-3 text-slate-900 border-b-2 border-[#C81018]/70 pb-1 inline-block">
              Key Services
            </h4>

            <ul className="space-y-2.5">
              {KEY_SERVICES.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.link}
                    className="flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-[#C81018] transition-colors"
                  >
                    <ChevronRight className="w-3 h-3 text-[#C81018] shrink-0" />
                    <span>{item.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 3. GET IN TOUCH */}
        <div className="pt-4 border-t border-slate-200/80">
          <h4 className="text-xs font-extrabold uppercase tracking-wider mb-3 text-slate-900 border-b-2 border-[#C81018]/70 pb-1 inline-block">
            Get in Touch
          </h4>

          <div className="grid grid-cols-1 gap-2">
            <div className="grid grid-cols-2 gap-2">
              <a
                href="tel:+919953306560"
                className="flex items-center gap-2.5 p-2.5 rounded-xl bg-[#F4F7FA] border border-slate-200/90 hover:border-[#C81018]/40 active:scale-[0.98] transition-all"
              >
                <div className="p-2 bg-rose-50 border border-rose-200/70 rounded-lg text-[#C81018] shrink-0">
                  <Phone className="w-4 h-4" />
                </div>

                <div className="min-w-0">
                  <span className="block text-[9.5px] uppercase tracking-wider text-slate-500 font-bold">
                    Call Desk
                  </span>
                  <span className="block text-[11px] font-bold text-slate-900 truncate">
                    +91-9953306560
                  </span>
                </div>
              </a>

              <button
                type="button"
                onClick={handleWhatsApp}
                className="flex items-center gap-2.5 p-2.5 rounded-xl bg-[#F4F7FA] border border-slate-200/90 hover:border-emerald-300 active:scale-[0.98] transition-all text-left"
              >
                <div className="p-2 bg-emerald-50 border border-emerald-200/70 rounded-lg text-[#128C7E] shrink-0">
                  <MessageCircle className="w-4 h-4" />
                </div>

                <div className="min-w-0">
                  <span className="block text-[9.5px] uppercase tracking-wider text-slate-500 font-bold">
                    WhatsApp
                  </span>
                  <span className="block text-[11px] font-bold text-slate-900 truncate">
                    24/7 Care Chat
                  </span>
                </div>
              </button>
            </div>

            <a
              href="mailto:veramedhs@gmail.com"
              className="flex items-center gap-3 p-2.5 rounded-xl bg-[#F4F7FA] border border-slate-200/90 hover:border-[#C81018]/40 transition-colors"
            >
              <div className="p-2 bg-white border border-slate-200 rounded-lg text-[#C81018] shrink-0">
                <Mail className="w-4 h-4" />
              </div>

              <span className="text-xs font-medium text-slate-800 truncate">
                veramedhs@gmail.com
              </span>
            </a>

            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-2.5 rounded-xl bg-[#F4F7FA] border border-slate-200/90 hover:border-[#C81018]/40 transition-colors"
            >
              <div className="p-2 bg-white border border-slate-200 rounded-lg text-[#C81018] shrink-0">
                <MapPin className="w-4 h-4" />
              </div>

              <span className="text-xs font-medium text-slate-800">
                Sec-46, Gurugram, Haryana, India
              </span>
            </a>

            <div className="flex items-center gap-2.5 px-2 pt-1 text-slate-600">
              <Globe className="w-4 h-4 text-[#C81018] shrink-0" />
              <span className="text-xs font-semibold">
                24/7 Global Patient Support
              </span>
            </div>
          </div>
        </div>

        {/* 4. BOTTOM LEGAL & COPYRIGHT BAR */}
        <div className="border-t border-slate-200 pt-4 space-y-2.5 text-center">
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-1.5 text-[11px] font-medium text-slate-600">
            <Link to="/privacy-policy" className="hover:text-[#C81018]">
              Privacy Policy
            </Link>

            <Link to="/terms-and-condition" className="hover:text-[#C81018]">
              Terms of Service
            </Link>

            <Link to="/medical-desclaimar" className="hover:text-[#C81018]">
              Medical Disclaimer
            </Link>
          </div>

          <p className="text-slate-500 text-[11px]">
            © {new Date().getFullYear()} Veramed Health Solutions | Founded by
            Shah Fahad
          </p>
        </div>

      </div>
    </footer>
  );
};

export default MobileFooter;
