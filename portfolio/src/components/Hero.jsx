import TextBlurReveal from './TextBlurReveal';
import CopyEmailButton from './CopyEmailButton';
import { SOCIALS } from '../data/contactData';

const stack = ['React', 'Next.js', 'TypeScript', 'Tailwind', 'Flutter', 'Supabase', 'Java', 'Spring Boot', 'Claude'];

const Hero = () => (
    <section id="inicio" className="relative flex min-h-dvh flex-col overflow-hidden pt-16">
        {/* Halo de acento muy sutil */}
        <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-40 top-10 h-[36rem] w-[36rem] rounded-full bg-accent/[0.07] blur-[120px]"
        />

        <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-5 pb-10 pt-8 md:px-10 md:pt-20">
            <div className="flex items-center justify-between">
                <span className="kicker">(00) — Hola, soy</span>
                <span className="kicker hidden sm:block">Portfolio · {new Date().getFullYear()}</span>
            </div>

            <h1 className="my-8 font-display font-bold leading-[0.82] tracking-tightest text-paper md:my-10">
                <TextBlurReveal
                    as="span"
                    text="Penoff"
                    animateBy="letters"
                    delay={60}
                    startOnView={false}
                    className="block text-[clamp(4.75rem,17vw,15rem)]"
                />
                <TextBlurReveal
                    as="span"
                    text={[{ text: 'Pablo', className: 'font-serif font-normal italic tracking-tight text-accent' }]}
                    animateBy="letters"
                    delay={60}
                    startOnView={false}
                    className="block pl-[0.08em] text-[clamp(4.75rem,17vw,15rem)] md:pl-[1.2em]"
                />
            </h1>

            <div className="grid gap-8 border-t border-line pt-7 md:grid-cols-12 md:gap-10 md:pt-8">
                <div className="md:col-span-4">
                    <span className="kicker">Software Developer</span>
                    <div className="mt-3 flex items-center gap-2 md:mt-4">
                        <span className="h-2 w-2 rounded-full bg-accent dot-live" aria-hidden="true" />
                        <span className="text-sm text-paper">Disponible para trabajar</span>
                    </div>
                    <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
                        {SOCIALS.map((s) => (
                            <a
                                key={s.label}
                                href={s.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="link-draw inline-flex min-h-[28px] items-center pb-0.5 text-sm text-muted hover:text-accent"
                            >
                                {s.label} ↗
                            </a>
                        ))}
                    </div>
                </div>

                <div className="md:col-span-8">
                    <p className="max-w-2xl text-2xl leading-snug text-paper md:text-4xl md:leading-[1.15]">
                        Software Developer. Transformo ideas en código{' '}
                        <span className="font-serif italic text-accent">escalable</span>.
                    </p>

                    <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4 md:mt-8">
                        <a
                            href="#trabajos"
                            className="group inline-flex min-h-[44px] items-center gap-3 rounded-full bg-paper px-6 py-3 font-medium text-ink transition-colors hover:bg-accent"
                        >
                            Ver mis Trabajos
                            <span className="transition-transform duration-300 group-hover:translate-y-0.5">↓</span>
                        </a>
                        <a href="#contacto" className="link-draw inline-flex min-h-[36px] items-center pb-0.5 font-medium text-paper hover:text-accent">
                            Contactar →
                        </a>
                        <CopyEmailButton />
                    </div>
                </div>
            </div>

            <ul className="mt-10 flex flex-wrap gap-x-5 gap-y-2 md:mt-12" aria-label="Stack principal">
                {stack.map((tech, i) => (
                    <li key={tech} className="kicker flex items-center gap-5">
                        {tech}
                        {i < stack.length - 1 && <span className="text-line" aria-hidden="true">/</span>}
                    </li>
                ))}
            </ul>
        </div>
    </section>
);

export default Hero;
