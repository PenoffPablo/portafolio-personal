import TextBlurReveal from './TextBlurReveal';
import CopyEmailButton from './CopyEmailButton';
import { SOCIALS } from '../data/contactData';

const stack = ['React', 'Next.js', 'TypeScript', 'Tailwind', 'Flutter', 'Supabase', 'Java', 'Spring Boot', 'Python'];

const Hero = () => (
    <section id="inicio" className="relative flex flex-col overflow-hidden pt-16">
        {/* Halo de acento muy sutil */}
        <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-40 top-10 h-[36rem] w-[36rem] rounded-full bg-accent/[0.07] blur-[120px]"
        />

        <div className="mx-auto flex w-full max-w-7xl flex-col px-5 pb-8 pt-6 md:px-10 md:pb-12 md:pt-12">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="kicker">(00) — Hola, soy</span>
                <span className="kicker">Mendoza, Argentina · {new Date().getFullYear()}</span>
            </div>

            <h1 className="my-5 font-display font-bold leading-[0.84] tracking-tightest text-paper md:my-7">
                <TextBlurReveal
                    as="span"
                    text="Pablo"
                    animateBy="letters"
                    delay={60}
                    startOnView={false}
                    className="block text-[clamp(4.25rem,13.5vw,11rem)]"
                />
                <TextBlurReveal
                    as="span"
                    text={[{ text: 'Penoff', className: 'font-serif font-normal italic tracking-tight text-accent' }]}
                    animateBy="letters"
                    delay={60}
                    startOnView={false}
                    className="block pl-[0.08em] text-[clamp(4.25rem,13.5vw,11rem)] md:pl-[1.15em]"
                />
            </h1>

            <div className="grid gap-7 border-t border-line pt-6 md:grid-cols-12 md:gap-10 md:pt-7">
                <div className="md:col-span-4">
                    <span className="kicker">Freelance &amp; Equipos</span>
                    <p className="mt-2.5 max-w-xs text-sm leading-relaxed text-paper/85">
                        Abierto a nuevos proyectos freelance o sumarme a equipos de desarrollo.
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
                        {SOCIALS.map((s) => (
                            <a
                                key={s.label}
                                href={s.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="link-draw inline-flex min-h-[32px] items-center gap-1 pb-0.5 text-sm font-medium text-paper/90 hover:text-accent"
                            >
                                <span>{s.label}</span>
                                <span aria-hidden="true">↗</span>
                            </a>
                        ))}
                    </div>
                </div>

                <div className="md:col-span-8">
                    <p className="max-w-2xl text-xl leading-snug text-paper sm:text-2xl md:text-[1.85rem] md:leading-[1.22]">
                        Desarrollador de software. Construyo aplicaciones web en producción, apps móviles con Flutter y sistemas embebidos{' '}
                        <span className="font-serif italic text-accent">de punta a punta</span>.
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 md:mt-7">
                        <a
                            href="#trabajos"
                            className="group inline-flex min-h-[44px] items-center gap-3 rounded-full bg-paper px-6 py-3 font-medium text-ink transition-colors hover:bg-accent"
                        >
                            Ver mis Trabajos
                            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-y-0.5">↓</span>
                        </a>
                        <a href="#contacto" className="link-draw inline-flex min-h-[40px] items-center gap-1.5 pb-0.5 font-medium text-paper hover:text-accent">
                            <span>Contactar</span>
                            <span aria-hidden="true">→</span>
                        </a>
                        <CopyEmailButton />
                    </div>
                </div>
            </div>

            <ul className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 md:mt-10" aria-label="Stack habitual">
                <li className="kicker text-paper/90">Stack habitual:</li>
                {stack.map((tech, i) => (
                    <li key={tech} className="flex items-center gap-4 font-mono text-xs uppercase tracking-[0.11em] text-paper/80">
                        {tech}
                        {i < stack.length - 1 && <span className="text-muted/60" aria-hidden="true">/</span>}
                    </li>
                ))}
            </ul>
        </div>
    </section>
);

export default Hero;
