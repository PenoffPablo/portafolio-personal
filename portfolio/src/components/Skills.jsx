import useInView from '../hooks/useInView';
import TextBlurReveal from './TextBlurReveal';
import { credentials, skills } from '../data/skillsData';

const Skills = () => {
    const [ref, isInView] = useInView();
    const [credsRef, credsInView] = useInView();

    return (
        <section id="habilidades" className="border-t border-line py-16 md:py-32">
            <div className="mx-auto max-w-7xl px-5 md:px-10">
                <header className="mb-10 grid gap-4 md:mb-20 md:grid-cols-12 md:items-end md:gap-6">
                    <div className="md:col-span-7">
                        <span className="kicker">(03) — Stack</span>
                        <TextBlurReveal
                            as="h2"
                            text={[
                                { text: 'Mis' },
                                { text: 'Habilidades', className: 'font-serif font-normal italic text-accent' },
                            ]}
                            className="mt-3 font-display text-5xl font-bold leading-[0.95] tracking-tighter md:mt-4 md:text-7xl"
                        />
                    </div>
                    <p className="text-muted md:col-span-5 md:text-right">
                        Lenguajes, frameworks y bases de datos que uso habitualmente en desarrollo web, móvil, backend y sistemas embebidos.
                    </p>
                </header>

                <div
                    ref={ref}
                    className={`reveal ${isInView ? 'is-in' : ''} grid grid-cols-2 gap-x-5 gap-y-8 md:gap-x-10 md:gap-y-12 lg:grid-cols-3`}
                >
                    {skills.map((group, gi) => (
                        <div key={group.category} className="border-t border-line pt-4 md:pt-6">
                            <div className="flex items-baseline justify-between gap-2">
                                <h3 className="kicker text-paper">{group.category}</h3>
                                <span className="font-mono text-xs text-accent">0{gi + 1}</span>
                            </div>
                            <ul className="mt-4 space-y-2 md:mt-6 md:space-y-3">
                                {group.technologies.map((tech) => (
                                    <li
                                        key={tech.name}
                                        className="group flex items-center gap-2.5 font-display text-[15px] text-paper/90 transition-colors hover:text-accent sm:text-lg md:gap-3 md:text-xl"
                                    >
                                        <span className="h-px w-2.5 shrink-0 bg-edge transition-all duration-300 group-hover:w-5 group-hover:bg-accent md:w-3 md:group-hover:w-6" aria-hidden="true" />
                                        <span>{tech.name}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div
                    ref={credsRef}
                    className={`reveal ${credsInView ? 'is-in' : ''} mt-14 border-t border-line pt-12 md:mt-24 md:grid md:grid-cols-12 md:gap-10 md:pt-16`}
                >
                    <div className="mb-8 md:col-span-4 md:mb-0">
                        <span className="kicker">Credenciales</span>
                        <h3 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-paper md:text-4xl">
                            Formación &amp;{' '}
                            <span className="font-serif font-normal italic text-accent">Certificaciones</span>
                        </h3>
                        <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
                            Formación académica, certificaciones técnicas y nivel de idioma acreditado.
                        </p>
                    </div>

                    <ul className="divide-y divide-line border-y border-line md:col-span-8">
                        {credentials.map((item) => (
                            <li key={item.title} className="flex flex-col gap-2 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6 md:py-5">
                                <div>
                                    <p className="font-display text-base font-medium text-paper md:text-lg">
                                        {item.title}
                                    </p>
                                    <p className="mt-0.5 text-sm text-muted">
                                        <span className="text-paper/85">{item.issuer}</span>
                                        {' · '}
                                        {item.detail}
                                    </p>
                                </div>
                                <div className="flex shrink-0 items-center gap-3 font-mono text-xs uppercase tracking-wider">
                                    <span className="text-muted">{item.type}</span>
                                    <span className="tabular-nums text-accent">{item.date}</span>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default Skills;
