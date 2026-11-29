import { useEffect, useRef, useState } from 'react';
import TextBlurReveal from './TextBlurReveal';

/**
 * Sección de contacto. Adaptada de 21st.dev — kedhareswer/weird-brief-cta:
 * titular gigante, botones "magnéticos" que siguen al puntero, píldora que copia
 * el email con aviso, etiqueta contextual junto al cursor y un abanico de
 * capturas que se despliega al pasar el mouse (acá con capturas de mis proyectos).
 */

const EMAIL = 'pablopenoff@hotmail.com';

const PULL = [0.22, 0.32];
const PULL_INNER = [0.12, 0.16];
const magnet = (dx, dy, k) => `translate(${(dx * k[0]).toFixed(1)}px, ${(dy * k[1]).toFixed(1)}px)`;

const FAN = [
    { src: '/home-extrarango.png', rot: '-7deg', spread: 'translate(-46%, 10%) rotate(-17deg)' },
    { src: '/Home-ParkScan.png', rot: '6deg', spread: 'translate(46%, 10%) rotate(15deg)' },
    { src: '/home-streamtunes.png', rot: '-1deg', spread: 'translateY(-12%) rotate(-2deg)' },
];

const socials = [
    { label: 'GitHub', href: 'https://github.com/PenoffPablo' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/pablopenoff' },
];

const Footer = () => {
    const cursorRef = useRef(null);
    const labelRef = useRef(null);
    const st = useRef({ fine: false, still: false, magnet: null, box: null, label: '' });
    const [toast, setToast] = useState({ text: '', on: false });
    const toastTimer = useRef(0);

    useEffect(() => {
        const rm = window.matchMedia('(prefers-reduced-motion: reduce)');
        const fp = window.matchMedia('(hover: hover) and (pointer: fine)');
        const sync = () => {
            st.current.still = rm.matches;
            st.current.fine = fp.matches;
        };
        sync();
        rm.addEventListener('change', sync);
        fp.addEventListener('change', sync);
        return () => {
            rm.removeEventListener('change', sync);
            fp.removeEventListener('change', sync);
            clearTimeout(toastTimer.current);
        };
    }, []);

    const say = (text) => {
        setToast({ text, on: true });
        clearTimeout(toastTimer.current);
        toastTimer.current = setTimeout(() => setToast((t) => ({ ...t, on: false })), 2600);
    };

    const releaseMagnet = () => {
        const m = st.current.magnet;
        if (m) {
            m.style.transform = '';
            m.removeAttribute('data-near');
            if (m.firstElementChild) m.firstElementChild.style.transform = '';
        }
        st.current.magnet = null;
        st.current.box = null;
    };

    const onMove = (ev) => {
        if (ev.pointerType !== 'mouse') return;
        const s = st.current;
        const t = ev.target;

        // Etiqueta contextual que sigue al cursor
        const hit = t.closest?.('[data-cursor]');
        const label = hit ? hit.getAttribute('data-cursor') : '';
        if (label !== s.label) {
            s.label = label;
            if (labelRef.current) labelRef.current.textContent = label;
            cursorRef.current?.toggleAttribute('data-label', !!label);
        }
        if (cursorRef.current && s.fine) {
            cursorRef.current.style.transform = `translate3d(${ev.clientX}px, ${ev.clientY}px, 0)`;
        }

        // Botones magnéticos
        const mag = s.fine && !s.still ? t.closest?.('[data-magnet]') : null;
        if (mag !== s.magnet) {
            releaseMagnet();
            if (mag) {
                s.magnet = mag;
                s.box = mag.getBoundingClientRect();
                mag.setAttribute('data-near', '');
            }
        }
        if (s.magnet && s.box) {
            const dx = ev.clientX - (s.box.left + s.box.width / 2);
            const dy = ev.clientY - (s.box.top + s.box.height / 2);
            s.magnet.style.transform = magnet(dx, dy, PULL);
            if (s.magnet.firstElementChild) s.magnet.firstElementChild.style.transform = magnet(dx, dy, PULL_INNER);
        }
    };

    const onLeave = () => {
        cursorRef.current?.removeAttribute('data-label');
        st.current.label = '';
        releaseMagnet();
    };

    const copyEmail = () => {
        const done = () => say('Email copiado. ¡Hablemos!');
        if (navigator.clipboard) navigator.clipboard.writeText(EMAIL).then(done, () => say(EMAIL));
        else say(EMAIL);
    };

    const pillBase =
        'relative inline-flex h-14 items-center rounded-full px-6 font-medium transition-transform duration-500 ease-[cubic-bezier(.2,1.6,.4,1)] data-[near]:duration-100 data-[near]:ease-linear';

    return (
        <footer id="contacto" className="relative overflow-hidden border-t border-line" onPointerMove={onMove} onPointerLeave={onLeave}>
            <div className="relative mx-auto max-w-7xl px-5 pb-10 pt-24 md:px-10 md:pt-36">
                <span className="kicker">(04) — Contacto</span>

                <div className="relative mt-6">
                    <TextBlurReveal
                        as="h2"
                        text={[
                            { text: '¿Tienes un proyecto en' },
                            { text: 'mente?', className: 'font-serif font-normal italic text-accent' },
                        ]}
                        className="max-w-[11ch] font-display text-[clamp(3.4rem,9.5vw,9.5rem)] font-bold leading-[0.88] tracking-tightest text-paper"
                    />

                    {/* Abanico de capturas (solo desktop) */}
                    <a
                        href="#trabajos"
                        data-cursor="Ver trabajos"
                        aria-label="Ver mis trabajos"
                        className="group/fan absolute right-[4%] top-0 hidden aspect-[3/4] w-[clamp(150px,15vw,220px)] lg:block"
                    >
                        {FAN.map((card) => (
                            <i
                                key={card.src}
                                className="absolute inset-0 rounded-2xl border-2 border-ink bg-cover bg-top shadow-[8px_10px_0_rgba(212,255,58,0.85)] transition-transform duration-700 ease-[cubic-bezier(.2,1.5,.4,1)]"
                                style={{ backgroundImage: `url(${card.src})`, transform: `rotate(${card.rot})`, '--spread': card.spread }}
                            />
                        ))}
                    </a>
                </div>

                <p className="mt-8 max-w-md text-lg leading-relaxed text-muted">
                    Actualmente estoy abierto a nuevas oportunidades. Si buscas un desarrollador comprometido, hablemos.
                </p>

                <div className="mt-10 flex flex-wrap gap-3">
                    <a href={`mailto:${EMAIL}`} data-magnet="" data-cursor="Escribime" className={`${pillBase} bg-accent text-ink`}>
                        <span className="inline-flex items-center gap-3 transition-transform duration-500 ease-[cubic-bezier(.2,1.6,.4,1)]">
                            Envíame un correo <span aria-hidden="true">→</span>
                        </span>
                    </a>
                    <button
                        type="button"
                        onClick={copyEmail}
                        data-magnet=""
                        data-cursor="Copiar"
                        className={`${pillBase} text-paper shadow-[inset_0_0_0_1.5px_rgba(237,237,237,0.35)] hover:shadow-[inset_0_0_0_1.5px_#d4ff3a]`}
                    >
                        <span className="font-mono text-sm transition-transform duration-500 ease-[cubic-bezier(.2,1.6,.4,1)]">{EMAIL}</span>
                    </button>
                </div>

                <div className="mt-24 flex flex-col gap-6 border-t border-line pt-8 md:flex-row md:items-center md:justify-between">
                    <ul className="flex gap-8">
                        {socials.map((s) => (
                            <li key={s.label}>
                                <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-draw pb-0.5 text-paper hover:text-accent">
                                    {s.label} ↗
                                </a>
                            </li>
                        ))}
                    </ul>
                    <p className="kicker">&copy; {new Date().getFullYear()} Penoff Pablo. Todos los derechos reservados.</p>
                    <a href="#inicio" className="kicker link-draw pb-0.5 hover:text-accent">Volver arriba ↑</a>
                </div>
            </div>

            {/* Aviso al copiar */}
            <div
                role="status"
                aria-live="polite"
                className={`fixed bottom-6 left-1/2 z-[70] -translate-x-1/2 whitespace-nowrap rounded-full bg-accent px-5 py-3 text-sm font-bold text-ink transition-transform duration-500 ease-[cubic-bezier(.2,1.5,.4,1)] ${
                    toast.on ? 'translate-y-0' : 'translate-y-[calc(100%+3rem)]'
                }`}
            >
                {toast.text}
            </div>

            {/* Etiqueta que acompaña al cursor */}
            <div ref={cursorRef} className="contact-cursor pointer-events-none fixed left-0 top-0 z-[80]" aria-hidden="true">
                <span ref={labelRef} className="kicker absolute left-4 top-4 origin-top-left scale-50 whitespace-nowrap rounded-full bg-accent px-2.5 py-1.5 text-ink opacity-0 transition-all duration-300" />
            </div>
        </footer>
    );
};

export default Footer;
