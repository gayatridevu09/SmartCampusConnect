import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { useCampus } from '../../context/CampusContext';

export const ToastContainer = () => {
  const { toasts, removeToast } = useCampus();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => {
        let Icon = CheckCircle2;
        let bgClass = 'bg-emerald-900/95 text-emerald-50 border-emerald-700/50 shadow-emerald-950/20';
        let iconClass = 'text-emerald-400';

        if (toast.type === 'info') {
          Icon = Info;
          bgClass = 'bg-slate-900/95 text-slate-100 border-slate-700/50 shadow-slate-950/20';
          iconClass = 'text-emerald-400';
        } else if (toast.type === 'warning') {
          Icon = AlertCircle;
          bgClass = 'bg-amber-900/95 text-amber-50 border-amber-700/50 shadow-amber-950/20';
          iconClass = 'text-amber-400';
        }

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center justify-between p-3.5 rounded-xl border backdrop-blur-md shadow-lg transition-all duration-300 transform translate-y-0 ${bgClass}`}
          >
            <div className="flex items-center gap-3">
              <Icon className={`w-5 h-5 shrink-0 ${iconClass}`} />
              <p className="text-sm font-medium tracking-tight leading-snug">{toast.message}</p>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="ml-3 text-slate-400 hover:text-white transition-colors p-1 rounded-md"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
