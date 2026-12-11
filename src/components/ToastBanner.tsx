"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { useStore } from "@/lib/store-context";

export function ToastBanner() {
  const { toastMessage } = useStore();

  return (
    <AnimatePresence>
      {toastMessage && (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.96 }}
          transition={{ duration: 0.25 }}
          className="fixed bottom-20 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2.5 rounded-2xl border border-[#FF8800]/40 bg-[#241247] px-5 py-3 text-sm font-semibold text-white shadow-2xl lg:bottom-8"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FF8800]" />
          <span className="max-w-[78vw] truncate">{toastMessage}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
