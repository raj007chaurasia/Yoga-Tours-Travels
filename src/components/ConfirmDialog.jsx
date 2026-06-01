import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineExclamation, HiOutlineX } from 'react-icons/hi';

/**
 * Custom themed confirmation dialog to replace native window.confirm & alert.
 * 
 * Usage:
 *   <ConfirmDialog
 *     isOpen={showConfirm}
 *     title="Delete Asset"
 *     message="Are you sure you want to remove this asset? This action cannot be undone."
 *     confirmLabel="Delete"        // optional, defaults to "Confirm"
 *     cancelLabel="Cancel"         // optional, defaults to "Cancel"
 *     variant="danger"             // "danger" | "warning" | "info"
 *     onConfirm={() => { ... }}
 *     onCancel={() => setShowConfirm(false)}
 *   />
 */
export default function ConfirmDialog({
  isOpen = false,
  title = 'Confirm Action',
  message = 'Are you sure you want to proceed?',
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  variant = 'danger',
  onConfirm,
  onCancel,
  showCancel = true,
}) {
  // Color mapping for variants
  const variants = {
    danger: {
      iconBg: 'bg-red-50',
      iconColor: 'text-red-500',
      confirmBtn: 'bg-red-600 hover:bg-red-700 focus:ring-red-500',
    },
    warning: {
      iconBg: 'bg-amber-50',
      iconColor: 'text-amber-500',
      confirmBtn: 'bg-amber-600 hover:bg-amber-700 focus:ring-amber-500',
    },
    info: {
      iconBg: 'bg-blue-50',
      iconColor: 'text-blue-500',
      confirmBtn: 'bg-blue-600 hover:bg-blue-700 focus:ring-blue-500',
    },
  };

  const v = variants[variant] || variants.danger;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-9999 flex items-center justify-center p-4"
          onClick={onCancel}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-charcoal/30 backdrop-blur-sm" />

          {/* Dialog Card */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 12 }}
            transition={{ type: 'spring', stiffness: 400, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative bg-white rounded-2xl border border-charcoal/8 shadow-2xl w-full max-w-sm overflow-hidden"
          >
            {/* Close button */}
            <button
              onClick={onCancel}
              className="absolute top-3 right-3 p-1.5 rounded-full hover:bg-slate-100 text-charcoal-light/50 hover:text-charcoal transition-colors cursor-pointer z-10"
            >
              <HiOutlineX className="text-base" />
            </button>

            {/* Content */}
            <div className="p-6 pt-7 flex flex-col items-center text-center">
              {/* Icon */}
              <div className={`w-14 h-14 rounded-full ${v.iconBg} flex items-center justify-center mb-4`}>
                <HiOutlineExclamation className={`text-2xl ${v.iconColor}`} />
              </div>

              {/* Title */}
              <h3 className="font-heading text-lg font-bold text-charcoal mb-1.5">
                {title}
              </h3>

              {/* Message */}
              <p className="text-charcoal-light/70 text-sm leading-relaxed max-w-xs">
                {message}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="px-6 pb-5 flex items-center gap-3">
              {showCancel && (
                <button
                  type="button"
                  onClick={onCancel}
                  className="flex-1 px-4 py-2.5 rounded-xl border border-charcoal/10 hover:border-charcoal/20 bg-white hover:bg-slate-50 text-charcoal text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
                >
                  {cancelLabel}
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  onConfirm?.();
                  onCancel?.();
                }}
                className={`flex-1 px-4 py-2.5 rounded-xl text-white text-xs font-bold uppercase tracking-wider transition-all cursor-pointer shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 ${v.confirmBtn}`}
              >
                {confirmLabel}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Custom hook to manage confirm dialog state cleanly.
 * 
 * Usage:
 *   const { confirmState, showConfirm, hideConfirm } = useConfirmDialog();
 * 
 *   showConfirm({
 *     title: 'Delete Asset',
 *     message: 'Are you sure?',
 *     variant: 'danger',
 *     confirmLabel: 'Delete',
 *     onConfirm: () => handleDelete(id),
 *   });
 * 
 *   <ConfirmDialog {...confirmState} onCancel={hideConfirm} />
 */
export function useConfirmDialog() {
  const [confirmState, setConfirmState] = useState({
    isOpen: false,
    title: 'Confirm Action',
    message: 'Are you sure you want to proceed?',
    confirmLabel: 'Confirm',
    cancelLabel: 'Cancel',
    variant: 'danger',
    showCancel: true,
    onConfirm: null,
  });

  const showConfirm = (opts) => {
    setConfirmState({
      isOpen: true,
      title: opts.title || 'Confirm Action',
      message: opts.message || 'Are you sure you want to proceed?',
      confirmLabel: opts.confirmLabel || 'Confirm',
      cancelLabel: opts.cancelLabel || 'Cancel',
      variant: opts.variant || 'danger',
      showCancel: opts.showCancel !== false,
      onConfirm: opts.onConfirm || null,
    });
  };

  const hideConfirm = () => {
    setConfirmState(prev => ({ ...prev, isOpen: false }));
  };

  return { confirmState, showConfirm, hideConfirm };
}

