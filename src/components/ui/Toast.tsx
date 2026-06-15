"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { IoHeart, IoNotificationsOutline, IoCloseOutline, IoCheckmarkOutline } from "react-icons/io5";


type ToastType = "success" | "favorite" | "info";

interface Toast {
  message: string;
  type: ToastType;
}

interface ToastContextValue {
  showToast: (message: string, type: ToastType) => void;
}


const ToastContext = createContext<ToastContextValue | null>(null);

export function useToast(): ToastContextValue {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
}


export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toast, setToast] = useState<Toast | null>(null);

  const showToast = useCallback((message: string, type: ToastType) => {
    setToast({ message, type });
  }, []);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}

      {/* Toast Notification */}
      {toast && (
        <div
          id="global-toast-notification"
          className="fixed bottom-6 right-6 z-50 bg-white border border-surface-highest p-4 rounded-2xl shadow-xl max-w-sm w-full flex gap-3.5 items-start animate-in slide-in-from-bottom duration-300"
        >
          {toast.type === "favorite" ? (
            <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-500 flex items-center justify-center shrink-0">
              <IoHeart className="w-4 h-4 fill-rose-500 text-rose-500" />
            </div>
          ) : toast.type === "success" ? (
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <IoCheckmarkOutline className="w-4 h-4" />
            </div>
          ) : (
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-primary flex items-center justify-center shrink-0">
              <IoNotificationsOutline className="w-4 h-4" />
            </div>
          )}

          <div className="flex-1 min-w-0">
            <span className="text-[10px] uppercase font-bold text-zinc-400 block tracking-wider font-sans">
              Showroom Indicator
            </span>
            <p className="text-xs font-semibold text-on-surface leading-tight mt-0.5">
              {toast.message}
            </p>
          </div>

          <button
            onClick={() => setToast(null)}
            className="p-1 rounded-full hover:bg-surface-low text-on-surface-variant self-start"
          >
            <IoCloseOutline className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </ToastContext.Provider>
  );
}
