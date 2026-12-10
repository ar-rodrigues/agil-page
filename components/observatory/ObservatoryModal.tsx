"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { X } from "lucide-react";
import styles from "./ObservatoryModal.module.css";

interface Props {
  buttonText: string;
  src?: string;
  className?: string;
  ariaLabel?: string;
  autoOpen?: boolean;
}

export default function ObservatoryModal({
  buttonText,
  src = "/tableros/ine/index.html",
  className,
  ariaLabel,
  autoOpen = false,
}: Props) {
  const [isOpen, setIsOpen] = useState(autoOpen);
  const [isClosing, setIsClosing] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const openModal = useCallback(() => {
    setIsClosing(false);
    setIsOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsClosing(true);
    timerRef.current = setTimeout(() => {
      setIsOpen(false);
      setIsClosing(false);
    }, 220);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  // Lock html + body scroll and attach ESC key listener
  useEffect(() => {
    if (!isOpen) return;

    const originalHtmlOverflow = document.documentElement.style.overflow;
    const originalBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeModal();
      }
    };

    const handleMessage = (e: MessageEvent) => {
      if (e.data && e.data.type === "AGIL_CLOSE_MODAL") {
        closeModal();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("message", handleMessage);
    return () => {
      document.documentElement.style.overflow = originalHtmlOverflow;
      document.body.style.overflow = originalBodyOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("message", handleMessage);
    };
  }, [isOpen, closeModal]);

  return (
    <>
      <button
        type="button"
        onClick={openModal}
        className={className}
        aria-label={ariaLabel || buttonText}
      >
        <span>{buttonText}</span>
      </button>

      {isOpen && (
        <div
          className={`${styles.modalOverlay} ${isClosing ? styles.modalOverlayClosing : ""}`}
          role="dialog"
          aria-modal="true"
          aria-label="Tablero Interactivo — AGIL"
        >
          {/* Minimalist floating close button */}
          <button
            type="button"
            onClick={closeModal}
            className={styles.closeBtn}
            aria-label="Cerrar tablero"
          >
            <X size={15} />
            <span className={styles.closeText}>Cerrar</span>
            <kbd className={styles.escKey}>ESC</kbd>
          </button>

          {/* Fullscreen clean iframe */}
          <div className={styles.frameContainer}>
            <iframe
              src={src}
              title="Radiografía Financiera y Operativa del INE — AGIL"
              className={styles.iframe}
              allowFullScreen
            />
          </div>
        </div>
      )}
    </>
  );
}
