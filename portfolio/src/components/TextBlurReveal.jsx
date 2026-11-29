import { useEffect, useRef, useState } from 'react';

/**
 * Texto que aparece palabra por palabra (o letra por letra) saliendo de un desenfoque.
 * Adaptado de 21st.dev — wensity/text-blur-reveal: misma animación en dos pasos,
 * reescrita con CSS (ver .tbr-* en index.css) para no depender de framer-motion.
 *
 * `text` puede ser un string o una lista de segmentos { text, className }
 * para darle estilo propio a algunas palabras.
 */
const TextBlurReveal = ({
    text,
    as = 'p',
    className = '',
    animateBy = 'words',
    delay = 90,
    startOnView = true,
    direction = 'top',
    duration = 0.7,
}) => {
    const Tag = as;
    const ref = useRef(null);
    const [inView, setInView] = useState(false);

    useEffect(() => {
        if (!startOnView) {
            const id = requestAnimationFrame(() => setInView(true));
            return () => cancelAnimationFrame(id);
        }
        const node = ref.current;
        if (!node || typeof IntersectionObserver === 'undefined') {
            setInView(true);
            return;
        }
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setInView(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.2 }
        );
        observer.observe(node);
        return () => observer.disconnect();
    }, [startOnView]);

    const segments = typeof text === 'string' ? [{ text }] : text;
    const plain = segments.map((s) => s.text).join(' ');
    const words = segments.flatMap((seg) =>
        seg.text.split(' ').map((w) => ({ word: w, className: seg.className || '' }))
    );

    const vars = {
        '--tbr-from': direction === 'top' ? '-0.45em' : '0.45em',
        '--tbr-mid': direction === 'top' ? '0.05em' : '-0.05em',
        '--tbr-dur': `${duration}s`,
    };

    let stagger = 0;
    return (
        <Tag ref={ref} className={`${className} ${inView ? 'tbr-in' : ''}`} style={vars} aria-label={plain}>
            {words.map(({ word, className: wc }, wi) => {
                const space = wi < words.length - 1 ? ' ' : '';
                if (animateBy === 'letters') {
                    return (
                        <span key={wi} className={`inline-flex whitespace-nowrap ${wc}`} aria-hidden="true">
                            {word.split('').map((ch, ci) => {
                                const i = stagger++;
                                return (
                                    <span key={ci} className="tbr-seg" style={{ animationDelay: `${i * delay}ms` }}>
                                        {ch}
                                    </span>
                                );
                            })}
                            {space}
                        </span>
                    );
                }
                const i = stagger++;
                return (
                    <span key={wi} className={`tbr-seg ${wc}`} style={{ animationDelay: `${i * delay}ms` }} aria-hidden="true">
                        {word}
                        {space}
                    </span>
                );
            })}
        </Tag>
    );
};

export default TextBlurReveal;
