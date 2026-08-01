"use client";

import { ReactNode } from "react";

type PopupProps = {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
};

export default function Popup({
  isOpen,
  onClose,
  title,
  children,
}: PopupProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-[95%] h-[90vh] overflow-y-auto rounded-3xl bg-[#171717] border border-white/10 shadow-2xl p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute right-6 top-5 text-3xl text-gray-400 hover:text-white transition"
        >
          ×
        </button>

        <h2 className="mb-8 text-4xl font-bold text-yellow-200">
          {title}
        </h2>

        <div>{children}</div>
      </div>
    </div>
  );
}