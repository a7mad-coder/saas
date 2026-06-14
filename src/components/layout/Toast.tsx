import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, AlertTriangle, XCircle, Info, X } from 'lucide-react';
import { useApp } from '@/context/AppContext';

const icons = {
  success: CheckCircle,
  warning: AlertTriangle,
  error: XCircle,
  info: Info,
};

const borderColors = {
  success: 'border-l-emerald-500',
  warning: 'border-l-yellow-500',
  error: 'border-l-red-500',
  info: 'border-l-cyan-500',
};

const iconColors = {
  success: 'text-emerald-500',
  warning: 'text-yellow-500',
  error: 'text-red-500',
  info: 'text-cyan-500',
};

export default function Toast() {
  const { toast, dismissToast } = useApp();

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ x: 120, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 120, opacity: 0 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className={`fixed top-6 right-6 z-[9999] w-[360px] bg-[#1A1A1A] border border-[#333] border-l-4 ${borderColors[toast.type]} rounded-lg shadow-lg p-4 flex items-start gap-3`}
        >
          {(() => {
            const Icon = icons[toast.type];
            return <Icon className={`w-5 h-5 ${iconColors[toast.type]} flex-shrink-0 mt-0.5`} />;
          })()}
          <div className="flex-1">
            <p className="text-sm text-white">{toast.message}</p>
          </div>
          <button onClick={dismissToast} className="text-zinc-500 hover:text-white transition-colors">
            <X className="w-4 h-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
