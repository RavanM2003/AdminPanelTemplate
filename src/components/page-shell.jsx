import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function PageShell({ className, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className={cn("space-y-6 lg:space-y-7", className)}
    >
      {children}
    </motion.div>
  );
}
