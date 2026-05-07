import { motion } from 'framer-motion';

export function LoadingScreen({ isVisible }) {
  if (!isVisible) {
    return null;
  }

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="h-16 w-16 rounded-full border-4 border-brand-500/20 border-t-brand-400 animate-spin" />
        <p className="text-sm font-semibold uppercase tracking-[0.4em] text-slate-300">
          Loading portfolio
        </p>
      </div>
    </motion.div>
  );
}