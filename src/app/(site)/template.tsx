"use client";

import { motion } from "motion/react";

// Re-mounts on every navigation → soft fade between pages.
// (Opacity only: a transform here would break `position: fixed` lightboxes inside pages.)
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45, ease: "easeOut" }}>
      {children}
    </motion.div>
  );
}
