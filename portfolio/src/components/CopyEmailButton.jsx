import { useEffect, useRef, useState } from 'react';
import { EMAIL } from '../data/contactData';

let lastAnnounced = '';

function legacyCopy(text) {
    const previousFocus = document.activeElement;
    const field = Object.assign(document.createElement('textarea'), { value: text });
    field.setAttribute('readonly', '');
    field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0';
    document.body.append(field);
    field.select();
    try {
        return document.execCommand('copy');
    } finally {
        field.remove();
        previousFocus?.focus({ preventScroll: true });
    }
}

const CopyEmailButton = ({ className = '', label }) => {
    const [status, setStatus] = useState(null); // 'copied' | 'failed' | null
    const [message, setMessage] = useState('');
    const timerRef = useRef(0);

    useEffect(() => () => clearTimeout(timerRef.current), []);

    const report = (ok) => {
        clearTimeout(timerRef.current);
        let nextMsg = ok ? '¡Copiado!' : 'No se pudo copiar';
        if (nextMsg === lastAnnounced) nextMsg += '\u00A0';
        lastAnnounced = nextMsg;

        setStatus(ok ? 'copied' : 'failed');
        setMessage('');
        requestAnimationFrame(() => setMessage(nextMsg));

        timerRef.current = setTimeout(() => {
            setStatus(null);
            setMessage('');
        }, 2200);
    };

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(EMAIL);
            report(true);
        } catch {
            report(legacyCopy(EMAIL));
        }
    };

    const isCopied = status === 'copied';
    const isFailed = status === 'failed';

    return (
        <span className={`relative inline-flex items-center gap-2 ${className}`}>
            <button
                type="button"
                onClick={handleCopy}
                data-copied={isCopied ? '' : undefined}
                data-failed={isFailed ? '' : undefined}
                className={`inline-flex min-h-[36px] min-w-[36px] items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors ${
                    isCopied
                        ? 'border-accent text-accent'
                        : 'border-line bg-surface/60 text-paper/90 hover:border-accent hover:text-accent'
                }`}
            >
                {isCopied ? (
                    <svg className="h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                ) : (
                    <svg className="h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                        <rect x="9" y="9" width="13" height="13" rx="2" />
                        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>
                )}
                <span>{label || EMAIL}</span>
            </button>
            <span
                role="status"
                aria-live="polite"
                className={`pointer-events-none rounded-full px-2.5 py-1 font-mono text-[11px] font-bold transition-opacity duration-200 ${
                    isFailed ? 'bg-red-500/20 text-red-300' : 'bg-accent text-ink'
                } ${message ? 'opacity-100' : 'opacity-0'}`}
            >
                {message}
            </span>
        </span>
    );
};

export default CopyEmailButton;
