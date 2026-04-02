import { useState, useCallback } from 'react';

let toastId = 0;

export function useToast() {
    const [toasts, setToasts] = useState([]);

    const addToast = useCallback((message, type = 'error') => {
        const id = ++toastId;
        setToasts((prev) => [...prev, { id, message, type }]);
        setTimeout(() => {
            setToasts((prev) => prev.map((t) => (t.id === id ? { ...t, exiting: true } : t)));
            setTimeout(() => {
                setToasts((prev) => prev.filter((t) => t.id !== id));
            }, 300);
        }, 4000);
    }, []);

    return { toasts, addToast };
}

function ToastContainer({ toasts }) {
    return (
        <div className="fixed bottom-6 right-6 z-[1000] flex flex-col gap-2 pointer-events-none">
            {toasts.map((t) => (
                <div
                    key={t.id}
                    className={`
            flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-white shadow-xl pointer-events-auto
            ${t.type === 'error' ? 'bg-[#DC2626] dark:bg-[#EF4444]' : 'bg-[#16A34A] dark:bg-[#22C55E]'}
            ${t.exiting ? 'animate-toastOut' : 'animate-toastIn'}
          `}
                >
                    {t.message}
                </div>
            ))}
        </div>
    );
}

export default ToastContainer;
