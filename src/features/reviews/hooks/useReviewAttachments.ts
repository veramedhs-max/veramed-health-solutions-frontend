import {
    useCallback,
    useEffect,
    useRef,
    useState,
} from "react";

import type { ChangeEvent } from "react";

import { REVIEW_LIMITS } from "../review.constants";

import type { Attachment } from "../reviews.types";

import {
    validateAttachment,
    validateAttachmentCount,
} from "../reviews.validation";

interface UseReviewAttachmentsOptions {
    onError: (message: string) => void;
    onClearMessages: () => void;
}

export const useReviewAttachments = ({
    onError,
    onClearMessages,
}: UseReviewAttachmentsOptions) => {
    const [attachments, setAttachments] =
        useState<Attachment[]>([]);

    const fileInputRef =
        useRef<HTMLInputElement>(null);

    const attachmentsRef =
        useRef<Attachment[]>([]);

    // Derived state
    const remainingSlots = Math.max(
        0,
        REVIEW_LIMITS.MAX_ATTACHMENTS -
        attachments.length
    );

    const canAddAttachments = remainingSlots > 0;

    // Release object URLs on unmount
    useEffect(() => {
        return () => {
            attachmentsRef.current.forEach(
                ({ preview }) => {
                    URL.revokeObjectURL(preview);
                }
            );

            attachmentsRef.current = [];
        };
    }, []);

    // Open file picker
    const openFilePicker = useCallback(() => {
        if (
            attachmentsRef.current.length >=
            REVIEW_LIMITS.MAX_ATTACHMENTS
        ) {
            return;
        }

        fileInputRef.current?.click();
    }, []);

    // Handle file selection
    const handleFileChange = useCallback(
        (event: ChangeEvent<HTMLInputElement>) => {
            const files = Array.from(
                event.target.files ?? []
            );

            event.target.value = "";

            if (files.length === 0) return;

            onClearMessages();

            const countError = validateAttachmentCount(
                attachmentsRef.current.length,
                files.length
            );

            if (countError) {
                onError(countError);
                return;
            }

            const validFiles: File[] = [];

            let firstError: string | null = null;

            for (const file of files) {
                const fileError = validateAttachment(file);

                if (fileError) {
                    firstError ??= fileError;
                    continue;
                }

                validFiles.push(file);
            }

            if (firstError) {
                onError(firstError);
            }

            if (validFiles.length === 0) return;

            const newAttachments: Attachment[] =
                validFiles.map((file) => ({
                    id: crypto.randomUUID(),
                    file,
                    preview: URL.createObjectURL(file),
                }));

            const updatedAttachments = [
                ...attachmentsRef.current,
                ...newAttachments,
            ];

            attachmentsRef.current =
                updatedAttachments;

            setAttachments(updatedAttachments);
        },
        [onError, onClearMessages]
    );

    // Remove individual attachment
    const removeAttachment = useCallback(
        (id: string) => {
            const attachment =
                attachmentsRef.current.find(
                    (item) => item.id === id
                );

            if (!attachment) return;

            URL.revokeObjectURL(attachment.preview);

            const updatedAttachments =
                attachmentsRef.current.filter(
                    (item) => item.id !== id
                );

            attachmentsRef.current =
                updatedAttachments;

            setAttachments(updatedAttachments);
        },
        []
    );

    // Clear all attachments
    const clearAttachments = useCallback(() => {
        attachmentsRef.current.forEach(
            ({ preview }) => {
                URL.revokeObjectURL(preview);
            }
        );

        attachmentsRef.current = [];

        setAttachments([]);

        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    }, []);

    return {
        attachments,
        fileInputRef,
        remainingSlots,
        canAddAttachments,
        openFilePicker,
        handleFileChange,
        removeAttachment,
        clearAttachments,
    };
};