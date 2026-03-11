"use client";

import React, { useRef, useCallback, useEffect } from "react";

interface DualScrollModalProps {
  isOpen: boolean;
  onClose: () => void;
  imageSrc: string;
  imageAlt?: string;
  children: React.ReactNode;
}

export default function DualScrollModal({
  isOpen,
  onClose,
  imageSrc,
  imageAlt = "",
  children,
}: DualScrollModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  const checkScrollability = useCallback(() => {
    // Force reflow so overflow is recalculated after image loads
    imageRef.current?.scrollHeight;
    textRef.current?.scrollHeight;
  }, []);

  // Native wheel listener so we can call preventDefault (passive: false)
  useEffect(() => {
    if (!isOpen) return;
    const modal = modalRef.current;
    if (!modal) return;

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();

      const imgEl = imageRef.current;
      const txtEl = textRef.current;
      if (!imgEl || !txtEl) return;

      const delta = e.deltaY;

      const imgHasOverflow = imgEl.scrollHeight > imgEl.clientHeight;
      const txtHasOverflow = txtEl.scrollHeight > txtEl.clientHeight;

      if (imgHasOverflow && txtHasOverflow) {
        // Both have overflow — scroll both together.
        // Each pane clamps at its own scroll limit independently,
        // so when one ends the other keeps going.
        imgEl.scrollTop += delta;
        txtEl.scrollTop += delta;
      } else if (imgHasOverflow) {
        imgEl.scrollTop += delta;
      } else if (txtHasOverflow) {
        txtEl.scrollTop += delta;
      }
    };

    modal.addEventListener("wheel", onWheel, { passive: false });
    return () => modal.removeEventListener("wheel", onWheel);
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div
        ref={modalRef}
        style={styles.modal}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button style={styles.closeBtn} onClick={onClose} aria-label="Close">
          &times;
        </button>

        {/* Image pane */}
        <div
          ref={imageRef}
          style={{
            ...styles.pane,
            borderRight: "1px solid #e5e7eb",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageSrc}
            alt={imageAlt}
            style={styles.image}
            onLoad={checkScrollability}
          />
        </div>

        {/* Text pane */}
        <div ref={textRef} style={styles.pane}>
          <div style={styles.textContent}>{children}</div>
        </div>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0, 0, 0, 0.6)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 9999,
  },
  modal: {
    position: "relative",
    display: "flex",
    width: "80vw",
    maxWidth: 1000,
    height: "70vh",
    background: "#fff",
    borderRadius: 12,
    overflow: "hidden",
    boxShadow: "0 25px 60px rgba(0,0,0,0.3)",
  },
  closeBtn: {
    position: "absolute",
    top: 8,
    right: 12,
    zIndex: 10,
    background: "none",
    border: "none",
    fontSize: 28,
    cursor: "pointer",
    color: "#666",
    lineHeight: 1,
  },
  pane: {
    flex: 1,
    overflow: "hidden", // we control scroll programmatically
    minWidth: 0,
  },
  image: {
    width: "100%",
    display: "block",
  },
  textContent: {
    padding: 24,
    fontSize: 16,
    lineHeight: 1.6,
    color: "#1f2937",
  },
};
