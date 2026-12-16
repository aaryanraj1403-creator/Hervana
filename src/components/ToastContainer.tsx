import React from 'react';
import { CheckCircle2, Info, AlertTriangle, XCircle, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useApp();

  if (toasts.length === 0) return null;

  const icons = {
    success: <CheckCircle2 className="h-5 w-5 text-[#285C40]" />,
    info: <Info className="h-5 w-5 text-[#285C40]" />,
    warning: <AlertTriangle className="h-5 w-5 text-amber-600" />,
    error: <XCircle className="h-5 w-5 text-rose-600" />,
  };

  return (
    <div
      aria-live="polite"
      className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full px-4 sm:px-0"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="flex items-start gap-3 rounded-xl border border-[#A8C3A0]/50 bg-white p-3.5 shadow-lg transition-all"
        >
          <div className="mt-0.5 shrink-0">{icons[toast.type]}</div>
          <div className="flex-1 text-sm">
            <p className="font-semibold text-[#24352B]">{toast.title}</p>
            {toast.description && (
              <p className="mt-0.5 text-xs text-[#4E6356]">{toast.description}</p>
            )}
          </div>
          <button
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss notification"
            className="text-[#4E6356] hover:text-[#24352B]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ))}
    </div>
  );
};
