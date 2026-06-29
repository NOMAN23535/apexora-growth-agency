"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function Loader() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setShow(false), 1100);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink"
        >
          <motion.svg
            width="64"
            height="64"
            viewBox="0 0 40 40"
            fill="none"
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <defs>
              <linearGradient id="loaderGrad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                <stop stopColor="#29A3FF" />
                <stop offset="1" stopColor="#0D63FF" />
              </linearGradient>
            </defs>
            <motion.path
              d="M20 2L37 35H27.5L20 20.5L12.5 35H3L20 2Z"
              fill="url(#loaderGrad)"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
            />
            <circle cx="20" cy="13" r="3.2" fill="white" />
          </motion.svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
