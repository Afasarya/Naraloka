"use client";

import React, { useEffect, useRef } from "react";
import { IconX } from "@/components/icons";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

export function Modal({ isOpen, onClose, title, children, footer }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      dialog.showModal();
    } else {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => onClose();
    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, [onClose]);

  if (!isOpen) return null;

  return (
    <dialog
      ref={dialogRef}
      className="fixed inset-0 z-50 m-auto rounded-2xl border-none p-0 shadow-xl backdrop:bg-black/40 backdrop:backdrop-blur-sm"
      style={{ maxWidth: "440px", width: "calc(100% - 32px)" }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      <div className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          {title && (
            <h3 className="text-lg font-bold" style={{ fontFamily: "var(--font-display)", color: "var(--color-primary-700)" }}>
              {title}
            </h3>
          )}
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-[var(--color-neutral-100)] transition-colors"
            aria-label="Tutup"
          >
            <IconX size={20} color="var(--color-neutral-500)" />
          </button>
        </div>

        {/* Body */}
        <div className="text-sm" style={{ color: "var(--color-neutral-600)", fontFamily: "var(--font-body)" }}>
          {children}
        </div>

        {/* Footer */}
        {footer && <div className="mt-6 flex gap-3 justify-end">{footer}</div>}
      </div>
    </dialog>
  );
}
