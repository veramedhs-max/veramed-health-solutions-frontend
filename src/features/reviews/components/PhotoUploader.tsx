import { memo, useId } from "react";

import type {
    ChangeEvent,
    RefObject,
} from "react";

import {
    ImagePlus,
    X,
} from "lucide-react";

import {
    ALLOWED_IMAGE_TYPES,
    REVIEW_LIMITS,
} from "../review.constants";

import type {
    Attachment,
} from "../reviews.types";

interface PhotoUploaderProps {
    attachments: readonly Attachment[];
    fileInputRef: RefObject<HTMLInputElement | null>;
    remainingSlots: number;
    canAddAttachments: boolean;
    disabled?: boolean;
    openFilePicker: () => void;
    onFileChange: (event: ChangeEvent<HTMLInputElement>) => void;
    onRemoveAttachment: (id: string) => void;
}

const ACCEPTED_IMAGE_TYPES = ALLOWED_IMAGE_TYPES.join(",");
const MAX_FILE_SIZE_MB = REVIEW_LIMITS.MAX_FILE_SIZE / (1024 * 1024);

const PhotoUploader = memo(function PhotoUploader({
    attachments,
    fileInputRef,
    remainingSlots,
    canAddAttachments,
    disabled = false,
    openFilePicker,
    onFileChange,
    onRemoveAttachment,
}: PhotoUploaderProps) {
    const inputId = useId();
    const descriptionId = useId();
    const isUploadDisabled = disabled || !canAddAttachments;

    return (
        <div>
            <div className="mb-1.5 flex items-baseline justify-between gap-2">
                <p className="text-[13.5px] font-bold text-[#0F2942]">
                    Add Photos{" "}
                    <span className="text-[12px] font-medium text-slate-400">
                        (Optional)
                    </span>
                </p>

                <p
                    id={descriptionId}
                    className="text-[10.5px] font-medium text-slate-400"
                >
                    Up to {REVIEW_LIMITS.MAX_ATTACHMENTS} photos ({MAX_FILE_SIZE_MB} MB max)
                </p>
            </div>

            <input
                id={inputId}
                ref={fileInputRef}
                type="file"
                accept={ACCEPTED_IMAGE_TYPES}
                multiple
                disabled={isUploadDisabled}
                onChange={onFileChange}
                aria-label="Upload patient photos"
                aria-describedby={descriptionId}
                className="hidden"
            />

            <div className="grid grid-cols-4 gap-2">
                <button
                    type="button"
                    disabled={isUploadDisabled}
                    onClick={openFilePicker}
                    aria-label="Upload photos"
                    aria-describedby={descriptionId}
                    className="flex aspect-[1.2] flex-col items-center justify-center rounded-xl border border-dashed border-[#128C7E]/45 bg-[#F4F9F9] text-[#0E6B60] transition-colors hover:border-[#128C7E] hover:bg-[#EBF6F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008F91] disabled:cursor-not-allowed disabled:opacity-50"
                >
                    <ImagePlus
                        size={22}
                        strokeWidth={1.8}
                        aria-hidden="true"
                        className="text-[#128C7E]"
                    />
                    <span className="mt-1 text-[10px] font-bold leading-tight">
                        Add Photo
                    </span>
                </button>

                {attachments.map((attachment, index) => (
                    <div
                        key={attachment.id}
                        className="relative aspect-[1.2] overflow-hidden rounded-xl border border-slate-200 bg-slate-50 shadow-2xs"
                    >
                        <img
                            src={attachment.preview}
                            alt={`Uploaded photo ${index + 1}`}
                            decoding="async"
                            className="h-full w-full object-cover"
                        />

                        <button
                            type="button"
                            disabled={disabled}
                            aria-label={`Remove photo ${index + 1}`}
                            onClick={() => onRemoveAttachment(attachment.id)}
                            className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-slate-900/75 text-white transition-colors hover:bg-slate-950 focus-visible:ring-2 focus-visible:ring-white disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            <X size={12} aria-hidden="true" />
                        </button>
                    </div>
                ))}

                {Array.from({ length: remainingSlots }).map((_, index) => (
                    <button
                        key={`empty-${index}`}
                        type="button"
                        disabled={isUploadDisabled}
                        aria-label={`Add photo ${attachments.length + index + 1}`}
                        onClick={openFilePicker}
                        className="flex aspect-[1.2] items-center justify-center rounded-xl border border-slate-200/80 bg-[#F8FAFA] transition-colors hover:border-slate-300 hover:bg-slate-100/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008F91] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        <ImagePlus
                            size={19}
                            strokeWidth={1.4}
                            aria-hidden="true"
                            className="text-slate-300"
                        />
                    </button>
                ))}
            </div>
        </div>
    );
});

export default PhotoUploader;
