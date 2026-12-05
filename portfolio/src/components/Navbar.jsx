import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import useActiveSection from '../hooks/useActiveSection';
import { EMAIL, SOCIALS } from '../data/contactData';

const sectionIds = ['inicio', 'trabajos', 'proyectos-personales', 'proyectos-universitarios', 'habilidades', 'contacto'];

const navLinks = [
    { href: '#trabajos', label: 'Trabajos', section: 'trabajos' },
    { href: '#proyectos-personales', label: 'Personales', section: 'proyectos-personales' },
    { href: '#proyectos-universitarios', label: 'Universidad', section: 'proyectos-universitarios' },
    { href: '#habilidades', label: 'Habilidades', section: 'habilidades' },
    { href: '#contacto', label: 'Contacto', section: 'contacto' },
];

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const activeSection = useActiveSection(sectionIds);
    const linkRefs = useRef({});
    const [pill, setPill] = useState({ left: 0, width: 0, visible: false });

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    // Pastilla que se desliza bajo el link de la sección activa
    useLayoutEffect(() => {
        const update = () => {
            const el = linkRefs.current[activeSection];
            if (!el) return setPill((p) => ({ ...p, visible: false }));
            setPill({ left: el.offsetLeft, width: el.offsetWidth, visible: true });
        };
        update();
        document.fonts?.ready.then(update);
        window.addEventListener('resize', update);
        return () => window.removeEventListener('resize', update);
    }, [activeSection]);

    useEffect(() => {
        document.body.style.overflow = isOpen ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [isOpen]);

    return (
        <>
            <nav
                aria-label="Principal"
                className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
                    scrolled || isOpen ? 'border-b border-line bg-ink/85 backdrop-blur-md' : 'border-b border-transparent'
                }`}
            >
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-10">
                    <a href="#inicio" className="group flex items-center gap-3" onClick={() => setIsOpen(false)}>
                        <span className="grid h-9 w-9 place-items-center rounded-full border border-edge font-display text-sm font-bold tracking-tight transition-colors group-hover:border-accent group-hover:text-accent">
                            PP
                        </span>
                        <span className="hidden font-display text-sm font-medium text-paper sm:block">Pablo Penoff</span>
                    </a>

                    <ul className="relative hidden items-center gap-1 rounded-full border border-edge/80 bg-surface/80 p-1 md:flex">
                        <span
                            aria-hidden="true"
                            className="absolute bottom-1 top-1 rounded-full bg-paper transition-all duration-500 ease-[cubic-bezier(.2,.9,.2,1)]"
                            style={{ left: pill.left, width: pill.width, opacity: pill.visible ? 1 : 0 }}
                        />
                        {navLinks.map((link) => {
                            const isActive = link.section === activeSection;
                            return (
                                <li key={link.href}>
                                    <a
                                        ref={(el) => { linkRefs.current[link.section] = el; }}
                                        href={link.href}
                                        className={`relative z-10 block rounded-full px-4 py-1.5 font-mono text-xs font-medium uppercase tracking-[0.11em] transition-colors duration-300 ${
                                            isActive ? 'text-ink' : 'text-paper/80 hover:text-paper'
                                        }`}
                                        {...(isActive ? { 'aria-current': 'page' } : {})}
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            );
                        })}
                    </ul>

                    <a
                        href="#contacto"
                        className="hidden items-center gap-2 rounded-full border border-edge bg-surface/60 px-3.5 py-1.5 transition-colors hover:border-accent md:inline-flex"
                    >
                        <span className="h-2 w-2 rounded-full bg-accent dot-live" aria-hidden="true" />
                        <span className="kicker text-paper">Disponible</span>
                    </a>

                    <div className="flex items-center gap-2 md:hidden">
                        <a
                            href="#contacto"
                            onClick={() => setIsOpen(false)}
                            className="inline-flex min-h-[36px] items-center gap-2 rounded-full border border-edge bg-surface/80 px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.11em] text-paper transition-colors hover:border-accent hover:text-accent"
                        >
                            <span className="h-1.5 w-1.5 rounded-full bg-accent dot-live" aria-hidden="true" />
                            Contacto
                        </a>
                        <button
                            type="button"
                            onClick={() => setIsOpen(!isOpen)}
                            aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú de navegación'}
                            aria-expanded={isOpen}
                            className="relative grid h-10 w-10 place-items-center rounded-full border border-edge"
                        >
                            <span className={`absolute h-px w-4 bg-paper transition-transform duration-300 ${isOpen ? 'rotate-45' : '-translate-y-1'}`} />
                            <span className={`absolute h-px w-4 bg-paper transition-transform duration-300 ${isOpen ? '-rotate-45' : 'translate-y-1'}`} />
                        </button>
                    </div>
                </div>
            </nav>

            {/* Menú móvil a pantalla completa */}
            <div
                className={`fixed inset-0 z-40 flex flex-col justify-between bg-ink px-5 pb-10 pt-28 transition-all duration-500 md:hidden ${
                    isOpen ? 'visible opacity-100' : 'invisible opacity-0'
                }`}
            >
                <ul className="space-y-2">
                    {navLinks.map((link, i) => (
                        <li
                            key={link.href}
                            className="transition-all duration-500"
                            style={{
                                transitionDelay: isOpen ? `${80 + i * 60}ms` : '0ms',
                                transform: isOpen ? 'none' : 'translateY(16px)',
                                opacity: isOpen ? 1 : 0,
                            }}
                        >
                            <a
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                className={`flex items-baseline gap-4 border-b border-line py-4 font-display text-4xl font-semibold tracking-tight ${
                                    link.section === activeSection ? 'text-accent' : 'text-paper'
                                }`}
                            >
                                <span className="font-mono text-xs text-muted">0{i + 1}</span>
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>
                <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-4 text-sm">
                        {SOCIALS.map((s) => (
                            <a
                                key={s.label}
                                href={s.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="link-draw pb-0.5 text-paper hover:text-accent"
                            >
                                {s.label} <span aria-hidden="true">↗</span>
                            </a>
                        ))}
                        <a href={`mailto:${EMAIL}`} className="font-mono text-xs text-muted hover:text-accent">
                            {EMAIL}
                        </a>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-accent dot-live" aria-hidden="true" />
                        <span className="kicker">Disponible para trabajar</span>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Navbar;
