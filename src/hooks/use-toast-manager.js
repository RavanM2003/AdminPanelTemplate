import { useEffect, useState } from "react";

export function useToastManager() {
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    if (!toasts.length) return undefined;
    const timer = window.setTimeout(() => {
      setToasts((current) => current.slice(1));
    }, 3200);
    return () => window.clearTimeout(timer);
  }, [toasts]);

  const showToast = (type, title, description) => {
    setToasts((current) => [...current, { id: Date.now() + Math.random(), type, title, description }]);
  };

  return {
    toasts,
    showToast,
    dismissToast(id) {
      setToasts((current) => current.filter((toast) => toast.id !== id));
    },
  };
}
