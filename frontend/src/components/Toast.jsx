import { useState, useEffect } from 'react';

// --- Toast Container (place this once in your layout) ---
export const ToastContainer = () => {
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    const handleAddToast = (e) => {
      const { type, message } = e.detail;
      const id = Date.now();
      setToasts((prev) => [...prev, { id, type, message }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3000);
    };

    window.addEventListener('add-toast', handleAddToast);
    return () => window.removeEventListener('add-toast', handleAddToast);
  }, []);

  const bgColor = {
    success: 'bg-green-600',
    error: 'bg-red-600',
  };

  return (
    <div className="fixed top-5 right-5 z-[100] space-y-2">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`px-4 py-2 rounded-md text-white shadow-lg text-sm ${bgColor[toast.type]}`}
        >
          {toast.message}
        </div>
      ))}
    </div>
  );
};

// --- Toast Emitter (use this to trigger toasts) ---
export const toast = {
  success: (message) => {
    window.dispatchEvent(new CustomEvent('add-toast', { detail: { type: 'success', message } }));
  },
  error: (message) => {
    window.dispatchEvent(new CustomEvent('add-toast', { detail: { type: 'error', message } }));
  },
};
