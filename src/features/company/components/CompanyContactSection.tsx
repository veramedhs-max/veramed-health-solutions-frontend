import {
  memo,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileText,
  Loader2,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Upload,
  User,
  X,
} from "lucide-react";
import PhoneInput, { type CountryData } from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { toast } from "sonner";

import { useConsultationStore } from "@/store/consultationStore";
import {
  ACCEPTED_CONTACT_FILES_ATTR,
  ALLOWED_CONTACT_FILE_TYPES,
  COMPANY_CONTACT,
  MAX_CONTACT_FILE_SIZE_BYTES,
  MAX_CONTACT_FILES,
  QUICK_INQUIRY_TOPICS,
} from "../company.data";

interface AttachedDocument {
  readonly id: string;
  readonly file: File;
  readonly previewUrl: string | null;
}

const FULL_NAME_REGEX = /^[A-Za-z\s.'-]{2,50}$/;

const CompanyContactSection = memo(function CompanyContactSection() {
  const { isLoading, isSuccess, error, submitConsultation, reset } =
    useConsultationStore();

  const [fullName, setFullName] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [phone, setPhone] = useState("");
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [attachments, setAttachments] = useState<AttachedDocument[]>([]);
  const [formError, setFormError] = useState("");
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const attachmentsRef = useRef<AttachedDocument[]>([]);

  useEffect(() => {
    attachmentsRef.current = attachments;
  }, [attachments]);

  // Clean up object URLs on unmount
  useEffect(() => {
    return () => {
      attachmentsRef.current.forEach((item) => {
        if (item.previewUrl) {
          URL.revokeObjectURL(item.previewUrl);
        }
      });
    };
  }, []);

  const clearAllAttachments = useCallback(() => {
    setAttachments((prev) => {
      prev.forEach((item) => {
        if (item.previewUrl) {
          URL.revokeObjectURL(item.previewUrl);
        }
      });
      return [];
    });
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }, []);

  useEffect(() => {
    if (isSuccess) {
      toast.success(
        "Request received! Our care coordinator will contact you shortly."
      );
      setSubmittedNotice(true);
      setFormError("");
      setFullName("");
      setPhone("");
      setCountryCode("+91");
      setSelectedTopics([]);
      setMessage("");
      clearAllAttachments();
      reset();
    } else if (error) {
      toast.error(error);
      setFormError(error);
      reset();
    }
  }, [isSuccess, error, reset, clearAllAttachments]);

  const handleWhatsAppOpen = useCallback(() => {
    const encoded = encodeURIComponent(COMPANY_CONTACT.WHATSAPP_DEFAULT_TEXT);
    window.open(
      `https://wa.me/${COMPANY_CONTACT.WHATSAPP_NUMBER}?text=${encoded}`,
      "_blank",
      "noopener,noreferrer"
    );
  }, []);

  const handlePhoneChange = useCallback(
    (value: string, data: CountryData | Record<string, never>) => {
      const dialCode =
        "dialCode" in data && typeof data.dialCode === "string"
          ? data.dialCode
          : "";

      if (dialCode) {
        setCountryCode(`+${dialCode}`);
        const pureNumber = value.startsWith(dialCode)
          ? value.slice(dialCode.length)
          : value;
        setPhone(pureNumber);
      } else {
        setPhone(value);
      }
      setFormError("");
    },
    []
  );

  const handleToggleTopic = useCallback((topic: string) => {
    setSelectedTopics((prev) =>
      prev.includes(topic)
        ? prev.filter((item) => item !== topic)
        : [...prev, topic]
    );
    setSubmittedNotice(false);
  }, []);

  const handleFileChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const selected = event.target.files;
      if (!selected || selected.length === 0) return;

      const remainingSlots = MAX_CONTACT_FILES - attachmentsRef.current.length;
      if (remainingSlots <= 0) {
        toast.error(`You can attach up to ${MAX_CONTACT_FILES} documents.`);
        event.target.value = "";
        return;
      }

      const incomingFiles = Array.from(selected).slice(0, remainingSlots);
      const validDocs: AttachedDocument[] = [];

      for (const file of incomingFiles) {
        if (
          !(ALLOWED_CONTACT_FILE_TYPES as readonly string[]).includes(file.type)
        ) {
          toast.error(`Unsupported file type: ${file.name}`);
          continue;
        }

        if (file.size > MAX_CONTACT_FILE_SIZE_BYTES) {
          toast.error(`File exceeds 10 MB limit: ${file.name}`);
          continue;
        }

        const previewUrl = file.type.startsWith("image/")
          ? URL.createObjectURL(file)
          : null;

        validDocs.push({
          id: `${file.name}-${file.lastModified}-${Math.random().toString(36).slice(2, 7)}`,
          file,
          previewUrl,
        });
      }

      if (validDocs.length > 0) {
        setAttachments((prev) => [...prev, ...validDocs]);
      }

      event.target.value = "";
    },
    []
  );

  const handleRemoveAttachment = useCallback((id: string) => {
    setAttachments((prev) => {
      const target = prev.find((item) => item.id === id);
      if (target?.previewUrl) {
        URL.revokeObjectURL(target.previewUrl);
      }
      return prev.filter((item) => item.id !== id);
    });
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError("");
    setSubmittedNotice(false);

    const trimmedName = fullName.trim();
    const digitsOnlyPhone = phone.replace(/\D/g, "");

    if (!trimmedName) {
      setFormError("Please enter your full name.");
      return;
    }

    if (!FULL_NAME_REGEX.test(trimmedName)) {
      setFormError("Please enter a valid full name (letters only).");
      return;
    }

    if (digitsOnlyPhone.length < 5 || digitsOnlyPhone.length > 15) {
      setFormError("Please enter a valid phone or WhatsApp number.");
      return;
    }

    const topicPrefix =
      selectedTopics.length > 0
        ? `[Topics: ${selectedTopics.join(", ")}]\n`
        : "";
    const composedMessage = `${topicPrefix}${message.trim()}`.trim();

    const formData = new FormData();
    formData.append("fullName", trimmedName);
    formData.append("phone", `${countryCode}${digitsOnlyPhone}`);
    formData.append(
      "message",
      composedMessage || "Requesting a free medical consultation."
    );
    formData.append("email", COMPANY_CONTACT.EMAIL);

    attachments.forEach((doc) => {
      formData.append("attachments[]", doc.file);
    });

    await submitConsultation(formData);
  };

  return (
    <section
      id="contact"
      aria-labelledby="mobile-contact-heading"
      className="scroll-mt-[7.5rem] border-t border-slate-200/85 bg-[#F4F7F8] px-4 pt-8 pb-10"
    >
      <div className="mx-auto max-w-lg space-y-5">
        {/* Section Header */}
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/90 bg-emerald-50 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-emerald-800">
            <span className="h-2 w-2 rounded-full bg-emerald-500 motion-safe:animate-pulse" />
            <span>24/7 International Care Desk</span>
          </div>

          <h2
            id="mobile-contact-heading"
            className="mt-2.5 font-serif text-[25px] font-bold leading-[1.18] tracking-tight text-[#0F2942]"
          >
            Speak With Our{" "}
            <span className="text-[#C81018]">Medical Team</span>
          </h2>

          <p className="mt-1.5 text-[12.5px] leading-[1.6] text-slate-600">
            Reach out instantly via WhatsApp or call, or share your reports for
            a confidential doctor opinion and treatment estimate.
          </p>
        </div>

        {/* Direct One-Tap Action Cards */}
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={handleWhatsAppOpen}
            className="flex flex-col items-start justify-between rounded-2xl bg-gradient-to-br from-[#128C7E] to-[#0D6E63] p-3.5 text-left text-white shadow-[0_10px_22px_-10px_rgba(18,140,126,0.55)] transition-transform active:scale-[0.98]"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15">
              <MessageCircle size={18} aria-hidden="true" />
            </div>
            <div className="mt-3">
              <span className="block text-[9.5px] font-bold uppercase tracking-[0.12em] text-emerald-100">
                Fastest Reply
              </span>
              <span className="mt-0.5 block text-[13.5px] font-extrabold leading-tight">
                WhatsApp Chat
              </span>
              <span className="mt-0.5 block text-[10.5px] text-emerald-100/90">
                24/7 Care Desk
              </span>
            </div>
          </button>

          <a
            href={COMPANY_CONTACT.PHONE_HREF}
            className="flex flex-col items-start justify-between rounded-2xl border border-slate-200/90 bg-white p-3.5 text-left shadow-[0_8px_20px_-10px_rgba(15,41,66,0.12)] transition-transform active:scale-[0.98]"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-50 text-[#C81018] border border-rose-200/70">
              <Phone size={18} aria-hidden="true" />
            </div>
            <div className="mt-3">
              <span className="block text-[9.5px] font-bold uppercase tracking-[0.12em] text-slate-500">
                Direct Helpline
              </span>
              <span className="mt-0.5 block text-[13px] font-extrabold leading-tight text-[#0F2942]">
                {COMPANY_CONTACT.PHONE_DISPLAY}
              </span>
              <span className="mt-0.5 block text-[10.5px] font-medium text-[#128C7E]">
                Tap to Call Now
              </span>
            </div>
          </a>
        </div>

        {/* Secondary Email Quick Bar */}
        <a
          href={COMPANY_CONTACT.EMAIL_HREF}
          className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/90 bg-white px-3.5 py-3 shadow-2xs transition-colors hover:border-[#128C7E]/40 active:scale-[0.99]"
        >
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EDF7F6] text-[#128C7E]">
              <Mail size={16} aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <span className="block text-[9.5px] font-bold uppercase tracking-wider text-slate-500">
                Email Medical Reports
              </span>
              <span className="block truncate text-[12.5px] font-bold text-[#0F2942]">
                {COMPANY_CONTACT.EMAIL}
              </span>
            </div>
          </div>
          <ExternalLink
            size={14}
            aria-hidden="true"
            className="shrink-0 text-slate-400"
          />
        </a>

        {/* Live Consultation & Inquiry Form Card */}
        <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_12px_28px_-12px_rgba(15,41,66,0.16)]">
          {/* Form Header Strip */}
          <div className="border-b border-slate-100 bg-gradient-to-r from-[#0F2942] to-[#173B5E] px-4 py-3.5 text-white">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="text-[15.5px] font-extrabold leading-snug">
                  Request Free Consultation
                </h3>
                <p className="mt-0.5 text-[11px] text-slate-300">
                  Doctor opinion, hospital options &amp; cost estimate
                </p>
              </div>
              <span className="shrink-0 rounded-full border border-emerald-400/35 bg-emerald-500/20 px-2.5 py-1 text-[9.5px] font-bold text-emerald-200">
                Free Service
              </span>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4 p-4">
            {/* Inline Success Banner */}
            {submittedNotice && (
              <div
                role="status"
                className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50/90 p-3 text-emerald-900"
              >
                <CheckCircle2
                  size={17}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-emerald-600"
                />
                <div className="text-[12px] leading-snug">
                  <p className="font-bold">Inquiry Submitted Successfully</p>
                  <p className="mt-0.5 text-emerald-800/90">
                    Thank you! A senior Veramed patient coordinator will contact
                    you via phone or WhatsApp shortly.
                  </p>
                </div>
              </div>
            )}

            {/* Inline Error Banner */}
            {formError && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50/90 p-3 text-[12px] font-medium text-[#B50D14]"
              >
                <AlertCircle
                  size={16}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0"
                />
                <span>{formError}</span>
              </div>
            )}

            {/* Quick-Tap Topics */}
            <div>
              <span className="block text-[11.5px] font-bold text-[#0F2942]">
                How can we help you?{" "}
                <span className="font-medium text-slate-400">(Optional)</span>
              </span>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {QUICK_INQUIRY_TOPICS.map((topic) => {
                  const isSelected = selectedTopics.includes(topic);
                  return (
                    <button
                      key={topic}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => handleToggleTopic(topic)}
                      className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-all active:scale-95 ${isSelected
                          ? "border-[#128C7E] bg-[#128C7E] text-white shadow-2xs"
                          : "border-slate-200 bg-slate-50 text-slate-700 hover:border-[#128C7E]/40"
                        }`}
                    >
                      {topic}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Full Name */}
            <div className="space-y-1.5">
              <label
                htmlFor="company-contact-name"
                className="block text-[12px] font-bold text-[#0F2942]"
              >
                Patient / Attendant Name{" "}
                <span className="text-[#C81018]">*</span>
              </label>
              <div className="relative">
                <User
                  size={15}
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-slate-400"
                />
                <input
                  id="company-contact-name"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  required
                  disabled={isLoading}
                  value={fullName}
                  onChange={(e) => {
                    setFullName(
                      e.target.value.replace(/[^A-Za-z\s.'-]/g, "")
                    );
                    setFormError("");
                    setSubmittedNotice(false);
                  }}
                  placeholder="Enter full name"
                  className="h-11 w-full rounded-xl border border-slate-200/90 bg-[#FAFBFB] pr-3 pl-9 text-[13.5px] text-[#0F2942] placeholder:text-slate-400 transition-colors focus:border-[#128C7E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#128C7E]/20 disabled:opacity-60"
                />
              </div>
            </div>

            {/* International Phone / WhatsApp */}
            <div className="space-y-1.5">
              <label
                htmlFor="company-contact-phone"
                className="block text-[12px] font-bold text-[#0F2942]"
              >
                Phone / WhatsApp Number{" "}
                <span className="text-[#C81018]">*</span>
              </label>
              <PhoneInput
                country="in"
                value={countryCode + phone}
                onChange={handlePhoneChange}
                disabled={isLoading}
                inputProps={{
                  id: "company-contact-phone",
                  name: "phone",
                  required: true,
                  autoComplete: "tel",
                }}
                containerClass="w-full"
                inputClass="!w-full !h-11 !text-[13.5px] !text-[#0F2942] !py-2 !pl-[48px] !border !border-slate-200/90 !bg-[#FAFBFB] !rounded-xl focus:!bg-white focus:!border-[#128C7E] focus:!ring-2 focus:!ring-[#128C7E]/20"
                buttonClass="!bg-[#FAFBFB] !border-slate-200/90 !rounded-l-xl hover:!bg-slate-100"
                dropdownClass="!bg-white !text-[#0F2942] !rounded-xl !shadow-xl !border !border-slate-200"
              />
            </div>

            {/* Medical Details */}
            <div className="space-y-1.5">
              <label
                htmlFor="company-contact-message"
                className="block text-[12px] font-bold text-[#0F2942]"
              >
                Medical Condition or Questions
              </label>
              <textarea
                id="company-contact-message"
                name="message"
                rows={3}
                disabled={isLoading}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  setSubmittedNotice(false);
                }}
                placeholder="Tell us about the treatment needed, patient age, or preferred city..."
                className="w-full resize-none rounded-xl border border-slate-200/90 bg-[#FAFBFB] p-3 text-[13px] leading-relaxed text-[#0F2942] placeholder:text-slate-400 transition-colors focus:border-[#128C7E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#128C7E]/20 disabled:opacity-60"
              />
            </div>

            {/* Medical Reports Upload (Optional) */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-bold text-[#0F2942]">
                  Attach Medical Reports{" "}
                  <span className="font-medium text-slate-400">(Optional)</span>
                </span>
                <span className="text-[10.5px] font-semibold text-slate-400">
                  {attachments.length}/{MAX_CONTACT_FILES} files
                </span>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept={ACCEPTED_CONTACT_FILES_ATTR}
                multiple
                disabled={isLoading}
                onChange={handleFileChange}
                className="sr-only"
              />

              {attachments.length > 0 && (
                <ul className="space-y-2">
                  {attachments.map((doc) => (
                    <li
                      key={doc.id}
                      className="flex items-center justify-between gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/80 p-2"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        {doc.previewUrl ? (
                          <img
                            src={doc.previewUrl}
                            alt=""
                            className="h-9 w-9 shrink-0 rounded-lg border border-slate-200 object-cover"
                          />
                        ) : (
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EDF7F6] text-[#128C7E]">
                            <FileText size={16} aria-hidden="true" />
                          </div>
                        )}

                        <div className="min-w-0">
                          <p className="truncate text-[12px] font-semibold text-[#0F2942]">
                            {doc.file.name}
                          </p>
                          <p className="text-[10.5px] text-slate-500">
                            {(doc.file.size / (1024 * 1024)).toFixed(2)} MB
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        aria-label={`Remove ${doc.file.name}`}
                        disabled={isLoading}
                        onClick={() => handleRemoveAttachment(doc.id)}
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 hover:bg-rose-50 hover:text-[#C81018]"
                      >
                        <X size={15} aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              {attachments.length < MAX_CONTACT_FILES && (
                <button
                  type="button"
                  disabled={isLoading}
                  onClick={() => fileInputRef.current?.click()}
                  className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-dashed border-slate-300 bg-[#FAFBFB] px-3 py-3 text-left transition-colors hover:border-[#128C7E] hover:bg-[#EDF7F6]/40 active:scale-[0.99] disabled:opacity-60"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EDF7F6] text-[#128C7E]">
                    <Upload size={15} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[12px] font-bold text-[#0F2942]">
                      {attachments.length > 0
                        ? "Add Another Report"
                        : "Tap to Upload Reports / Scans"}
                    </span>
                    <span className="block text-[10.5px] text-slate-500">
                      PDF, JPG, PNG, DOC • Up to 10 MB each
                    </span>
                  </div>
                </button>
              )}
            </div>

            {/* Primary Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#C80E16] via-[#D9141C] to-[#B00A11] px-4 py-3 text-[13.5px] font-bold tracking-wide text-white shadow-[0_8px_18px_-6px_rgba(200,14,22,0.55)] transition-all hover:brightness-105 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isLoading ? (
                <>
                  <Loader2
                    size={16}
                    aria-hidden="true"
                    className="animate-spin"
                  />
                  <span>Sending Request...</span>
                </>
              ) : (
                <>
                  <Send size={15} aria-hidden="true" />
                  <span>Send Free Consultation Request</span>
                </>
              )}
            </button>

            <div className="flex items-center justify-center gap-1.5 text-[10.5px] font-medium text-slate-500">
              <Lock
                size={12}
                aria-hidden="true"
                className="text-[#128C7E] shrink-0"
              />
              <span>100% Confidential • Shared only with specialist doctors</span>
            </div>
          </form>
        </div>

        {/* Gurugram Headquarters & Live Google Map Card */}
        <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_8px_22px_-10px_rgba(15,41,66,0.12)]">
          <div className="space-y-3 p-4">
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-[#C81018] border border-rose-200/70">
                <MapPin size={17} aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#C81018]">
                  India Headquarters
                </span>
                <h3 className="mt-0.5 text-[14.5px] font-extrabold text-[#0F2942]">
                  Veramed Health Solutions
                </h3>
                <p className="mt-0.5 text-[12px] leading-relaxed text-slate-600">
                  {COMPANY_CONTACT.ADDRESS_FULL}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 rounded-xl border border-slate-100 bg-[#F8FAFC] px-3 py-2.5">
              <Clock
                size={15}
                aria-hidden="true"
                className="text-[#128C7E] shrink-0"
              />
              <div className="text-[11.5px] leading-snug">
                <span className="block font-bold text-[#0F2942]">
                  {COMPANY_CONTACT.OFFICE_HOURS}
                </span>
                <span className="block text-[10.5px] text-slate-500">
                  {COMPANY_CONTACT.CARE_DESK_HOURS} (WhatsApp &amp; Calls)
                </span>
              </div>
            </div>
          </div>

          {/* Embedded Google Map */}
          <div className="relative h-52 w-full border-t border-slate-200/80 bg-slate-100">
            <iframe
              title="Veramed Health Solutions Gurugram Office Map"
              src={COMPANY_CONTACT.MAPS_EMBED_URL}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0"
            />
          </div>

          <div className="border-t border-slate-100 bg-white p-3">
            <a
              href={COMPANY_CONTACT.MAPS_DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-[12px] font-bold text-[#0F2942] transition-colors hover:border-[#128C7E]/40 hover:bg-[#EDF7F6]/60 active:scale-[0.99]"
            >
              <MapPin size={14} aria-hidden="true" className="text-[#C81018]" />
              <span>Open Directions in Google Maps</span>
              <ExternalLink size={12} aria-hidden="true" className="text-slate-400" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
});

export default CompanyContactSection;
