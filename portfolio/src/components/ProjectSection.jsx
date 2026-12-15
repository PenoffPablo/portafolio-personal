import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import ImageCarousel from './ImageCarousel';
import TextBlurReveal from './TextBlurReveal';
import { LockIcon } from './icons';
import useInView from '../hooks/useInView';

const MOBILE_QUERY = '(max-width: 767px)';
const subscribeMobile = (cb) => {
    const mq = window.matchMedia(MOBILE_QUERY);
    mq.addEventListener('change', cb);
    return () => mq.removeEventListener('change', cb);
};
const getIsMobile = () => window.matchMedia(MOBILE_QUERY).matches;
const getServerMobile = () => false;

const pad = (n) => String(n).padStart(2, '0');

const ProjectRow = ({ project, index, total, linkLabel, privateLabelText, isMobile, slideRef }) => {
    const [ref, isInView] = useInView();
    const flipped = index % 2 === 1;

    const setRefs = useCallback(
        (node) => {
            ref.current = node;
            if (slideRef) slideRef(node);
        },
        [ref, slideRef]
    );

    return (
        <article
            ref={setRefs}
            role={isMobile ? 'group' : undefined}
            aria-roledescription={isMobile ? 'slide' : undefined}
            aria-label={isMobile ? `${index + 1} de ${total}: ${project.title}` : undefined}
            className={`reveal-desktop ${isInView ? 'is-in' : ''} group flex w-[84vw] max-w-[380px] shrink-0 snap-start flex-col rounded-2xl border border-line bg-surface/50 p-5 md:grid md:w-auto md:max-w-none md:shrink md:snap-align-none md:grid-cols-12 md:gap-10 md:rounded-none md:border-0 md:border-t md:border-line md:bg-transparent md:p-0 md:py-16`}
        >
            <div className={`order-2 mt-5 flex flex-1 flex-col md:mt-0 md:col-span-6 ${flipped ? 'md:order-2 md:col-start-7' : 'md:order-1'}`}>
                <span className="font-mono text-sm text-accent">{pad(index + 1)}</span>

                <h3 className="mt-3 font-display text-2xl font-semibold leading-tight tracking-tight text-paper transition-colors duration-300 group-hover:text-accent md:mt-4 md:text-[2.6rem]">
                    {project.title}
                </h3>

                <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted md:mt-5 md:text-base">{project.description}</p>

                <p className="kicker mt-4 flex flex-wrap gap-x-3 gap-y-1 md:mt-6">
                    {project.tech.map((tech, i) => (
                        <span key={tech} className="flex gap-3">
                            <span className="text-paper/85">{tech}</span>
                            {i < project.tech.length - 1 && <span className="text-muted/60" aria-hidden="true">/</span>}
                        </span>
                    ))}
                </p>

                <div className="mt-auto pt-5 md:pt-8">
                    {project.url ? (
                        <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/link inline-flex min-h-[40px] items-center gap-3 rounded-full border border-edge px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:border-accent hover:bg-accent hover:text-ink"
                        >
                            {linkLabel}
                            <span aria-hidden="true" className="transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5">↗</span>
                        </a>
                    ) : (
                        <span className="inline-flex min-h-[40px] cursor-not-allowed select-none items-center gap-2 rounded-full border border-edge px-5 py-2.5 text-sm text-muted" title={privateLabelText}>
                            {privateLabelText}
                            <LockIcon />
                        </span>
                    )}
                </div>
            </div>

            <div className={`order-1 md:col-span-6 ${flipped ? 'md:order-1 md:col-start-1' : 'md:order-2'}`}>
                <div className="relative h-64 md:h-80 lg:h-96 overflow-hidden rounded-xl border border-line bg-surface md:rounded-2xl">
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/0 blur-3xl transition-colors duration-700 group-hover:bg-accent/10"
                    />
                    <ImageCarousel images={project.images} title={project.title} device={project.device} />
                </div>
            </div>
        </article>
    );
};

const ProjectSection = ({
    id,
    index,
    kicker,
    title,
    titleAccent,
    subtitle,
    projects,
    linkLabel = 'Visitar Sitio',
    privateLabelText = 'Sistema Privado',
    className = '',
}) => {
    const isMobile = useSyncExternalStore(subscribeMobile, getIsMobile, getServerMobile);
    
    const [activeIndex, setActiveIndex] = useState(0);
    const [announcement, setAnnouncement] = useState('');

    const trackRef = useRef(null);
    const slideRefs = useRef([]);
    const pendingTargetRef = useRef(null);
    const requestedFromLeftRef = useRef(null);
    const pendingTargetLeftRef = useRef(null);
    const lastSettledRef = useRef(0);
    const userInteractedRef = useRef(false);
    const rafRef = useRef(0);
    const settleTimerRef = useRef(0);

    const getSlideTargetLeft = useCallback((slideIdx) => {
        const track = trackRef.current;
        const slide = slideRefs.current[slideIdx];
        if (!track || !slide) return 0;
        const padLeft = parseFloat(getComputedStyle(track).paddingLeft) || 0;
        const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
        return Math.min(maxScroll, Math.max(0, slide.offsetLeft - padLeft));
    }, []);

    const getNearestSlide = useCallback(() => {
        const track = trackRef.current;
        if (!track) return 0;
        let closestIdx = 0;
        let minDist = Infinity;
        for (let i = 0; i < projects.length; i++) {
            const dist = Math.abs(track.scrollLeft - getSlideTargetLeft(i));
            if (dist < minDist) {
                minDist = dist;
                closestIdx = i;
            }
        }
        return closestIdx;
    }, [getSlideTargetLeft, projects.length]);

    const settle = useCallback(() => {
        const track = trackRef.current;
        if (!track) return;

        if (
            pendingTargetRef.current !== null &&
            requestedFromLeftRef.current !== null &&
            pendingTargetLeftRef.current !== null &&
            Math.abs(track.scrollLeft - requestedFromLeftRef.current) < 2 &&
            Math.abs(pendingTargetLeftRef.current - requestedFromLeftRef.current) >= 2
        ) {
            return;
        }

        const settled = getNearestSlide();
        pendingTargetRef.current = null;
        requestedFromLeftRef.current = null;
        pendingTargetLeftRef.current = null;
        setActiveIndex(settled);

        if (userInteractedRef.current && settled !== lastSettledRef.current) {
            lastSettledRef.current = settled;
            setAnnouncement(`Proyecto ${settled + 1} de ${projects.length}: ${projects[settled].title}`);
        }
    }, [getNearestSlide, projects]);

    useEffect(() => {
        if (!isMobile) {
            pendingTargetRef.current = null;
            requestedFromLeftRef.current = null;
            pendingTargetLeftRef.current = null;
            return;
        }

        const track = trackRef.current;
        if (!track) return;

        const hasScrollEnd = 'onscrollend' in window;

        const onScroll = () => {
            userInteractedRef.current = true;
            if (pendingTargetRef.current === null && !rafRef.current) {
                rafRef.current = requestAnimationFrame(() => {
                    rafRef.current = 0;
                    const nearest = getNearestSlide();
                    setActiveIndex((prev) => (prev === nearest ? prev : nearest));
                });
            }
            if (!hasScrollEnd) {
                clearTimeout(settleTimerRef.current);
                settleTimerRef.current = setTimeout(settle, 140);
            }
        };

        track.addEventListener('scroll', onScroll, { passive: true });
        if (hasScrollEnd) track.addEventListener('scrollend', settle);

        return () => {
            track.removeEventListener('scroll', onScroll);
            if (hasScrollEnd) track.removeEventListener('scrollend', settle);
            cancelAnimationFrame(rafRef.current);
            rafRef.current = 0;
            clearTimeout(settleTimerRef.current);
        };
    }, [isMobile, getNearestSlide, settle]);

    const scrollToSlide = (targetIdx) => {
        const track = trackRef.current;
        if (!track) return;
        userInteractedRef.current = true;
        const targetLeft = getSlideTargetLeft(targetIdx);
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        setActiveIndex(targetIdx);

        if (reducedMotion || Math.abs(track.scrollLeft - targetLeft) < 2) {
            pendingTargetRef.current = null;
            requestedFromLeftRef.current = null;
            pendingTargetLeftRef.current = null;
            track.scrollTo({ left: targetLeft, behavior: 'auto' });
            if (targetIdx !== lastSettledRef.current) {
                lastSettledRef.current = targetIdx;
                setAnnouncement(`Proyecto ${targetIdx + 1} de ${projects.length}: ${projects[targetIdx].title}`);
            }
            return;
        }

        requestedFromLeftRef.current = track.scrollLeft;
        pendingTargetLeftRef.current = targetLeft;
        pendingTargetRef.current = targetIdx;
        track.scrollTo({ left: targetLeft, behavior: 'smooth' });
    };

    const stepSlide = (delta) => {
        const base = pendingTargetRef.current !== null ? pendingTargetRef.current : getNearestSlide();
        const next = (base + delta + projects.length) % projects.length;
        scrollToSlide(next);
    };

    const onTrackKeyDown = (e) => {
        if (!isMobile || e.target !== trackRef.current) return;
        if (e.key === 'ArrowRight') {
            e.preventDefault();
            stepSlide(1);
        } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            stepSlide(-1);
        }
    };

    return (
        <section
            id={id}
            aria-roledescription={isMobile ? 'carousel' : undefined}
            aria-label={isMobile ? `${title} ${titleAccent}` : undefined}
            className={`pt-14 pb-16 md:pt-20 md:pb-28 ${className}`}
        >
            <div className="mx-auto max-w-7xl px-5 md:px-10">
                <header className="mb-8 grid gap-4 md:mb-16 md:grid-cols-12 md:items-end md:gap-6">
                    <div className="md:col-span-8">
                        <span className="kicker">({index}) — {kicker}</span>
                        <TextBlurReveal
                            as="h2"
                            text={[
                                { text: title },
                                { text: titleAccent, className: 'font-serif font-normal italic text-accent' },
                            ]}
                            className="mt-3 font-display text-5xl font-bold leading-[0.95] tracking-tighter md:mt-4 md:text-7xl"
                        />
                    </div>
                    <div className="md:col-span-4">
                        <p className="text-muted md:text-right">{subtitle}</p>
                        <p className="kicker mt-2 md:mt-3 md:text-right">{pad(projects.length)} proyectos</p>
                    </div>
                </header>

                {/* Barra de control móvil (orden DOM antes del track) */}
                {projects.length > 1 && (
                    <div className="mb-4 flex items-center justify-between gap-3 md:hidden">
                        <div className="flex items-center gap-3">
                            <span className="font-mono text-xs tabular-nums text-accent">
                                {pad(activeIndex + 1)} <span className="text-muted">/ {pad(projects.length)}</span>
                            </span>
                            <nav className="flex items-center" aria-label={`Elegir proyecto en ${title} ${titleAccent}`}>
                                {projects.map((project, i) => {
                                    const active = i === activeIndex;
                                    return (
                                        <button
                                            key={project.title}
                                            type="button"
                                            onClick={() => scrollToSlide(i)}
                                            aria-label={`Ir a proyecto ${i + 1}: ${project.title}`}
                                            aria-current={active ? 'true' : undefined}
                                            className="grid min-h-[28px] min-w-[24px] place-items-center px-0.5 [touch-action:manipulation]"
                                        >
                                            <span
                                                className={`block h-1.5 rounded-full transition-all duration-300 ${
                                                    active ? 'w-6 bg-accent' : 'w-1.5 bg-white/25'
                                                }`}
                                            />
                                        </button>
                                    );
                                })}
                            </nav>
                        </div>

                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                onClick={() => stepSlide(-1)}
                                aria-label="Proyecto anterior"
                                className="grid h-9 w-9 place-items-center rounded-full border border-edge bg-surface/80 text-paper transition-colors hover:border-accent hover:text-accent [touch-action:manipulation]"
                            >
                                <span aria-hidden="true">←</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => stepSlide(1)}
                                aria-label="Proyecto siguiente"
                                className="grid h-9 w-9 place-items-center rounded-full border border-edge bg-surface/80 text-paper transition-colors hover:border-accent hover:text-accent [touch-action:manipulation]"
                            >
                                <span aria-hidden="true">→</span>
                            </button>
                        </div>
                    </div>
                )}
            </div>

            <div className="mx-auto max-w-7xl md:px-10">
                <div
                    ref={trackRef}
                    tabIndex={isMobile ? 0 : undefined}
                    role={isMobile ? 'group' : undefined}
                    aria-label={isMobile ? 'Lista de proyectos' : undefined}
                    onKeyDown={onTrackKeyDown}
                    className="projects-track flex gap-4 overflow-x-auto px-5 pb-2 md:block md:overflow-visible md:border-b md:border-line md:px-0 md:pb-0"
                >
                    {projects.map((project, i) => (
                        <ProjectRow
                            key={project.title}
                            project={project}
                            index={i}
                            total={projects.length}
                            linkLabel={linkLabel}
                            privateLabelText={privateLabelText}
                            isMobile={isMobile}
                            slideRef={(node) => {
                                slideRefs.current[i] = node;
                            }}
                        />
                    ))}
                </div>
            </div>

            <p className="sr-only" role="status" aria-live="polite">
                {announcement}
            </p>
        </section>
    );
};

export default ProjectSection;
