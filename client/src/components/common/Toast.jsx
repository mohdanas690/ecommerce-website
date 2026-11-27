import { useState, useEffect } from 'react';

let showToastGlobal = null;

export function useToast() {
  return showToastGlobal;
}

export default function Toast() {
  const [toasts, setToasts] = useState([]);

  showToastGlobal = (message, type = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3500);
  };

  return (
    <div className="toast-container">
      {toasts.map((t) => (
        <div key={t.id} className={`toast toast-${t.type}`}>
          {t.type === 'success' ? '✅' : '❌'} {t.message}
        </div>
      ))}
    </div>
  );
}
