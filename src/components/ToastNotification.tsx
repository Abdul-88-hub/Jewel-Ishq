import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useStore } from '../context/StoreContext.tsx';

export function ToastNotification() {
  const { toast, dismissToast } = useStore();

  return (
    <div className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-50 pointer-events-none">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.22 }}
            role="status"
            className="pointer-events-auto flex items-center gap-3 rounded-full bg-dark-plum text-white px-5 py-3 shadow-[0_12px_32px_rgba(41,35,38,0.22)] border border-champagne/30"
          >
            <span className="text-xs font-medium">{toast.message}</span>
            <button
              type="button"
              onClick={dismissToast}
              aria-label="Dismiss notification"
              className="text-on-dark-muted hover:text-white cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
