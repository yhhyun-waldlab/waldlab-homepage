"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { copyTextToClipboard } from "@/lib/copyText";

export const WALDLAB_CONTACT_EMAIL = "info@waldlab.kr";

/** Matches footer email copy toast duration */
export const EMAIL_COPY_TOAST_MS = 2300;

export function useCopyContactEmail() {
  const [toastVisible, setToastVisible] = useState(false);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showCopyToast = useCallback(() => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToastVisible(true);
    toastTimerRef.current = setTimeout(() => {
      setToastVisible(false);
      toastTimerRef.current = null;
    }, EMAIL_COPY_TOAST_MS);
  }, []);

  const copyContactEmail = useCallback(async () => {
    const ok = await copyTextToClipboard(WALDLAB_CONTACT_EMAIL);
    if (ok) showCopyToast();
  }, [showCopyToast]);

  return { copyContactEmail, toastVisible, contactEmail: WALDLAB_CONTACT_EMAIL };
}