import useInView from '../hooks/useInView';
import TextBlurReveal from './TextBlurReveal';
import { skills } from '../data/skillsData';

const Skills = () => {
    const [ref, isInView] = useInView();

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
                        Stack tecnológico diverso. Me adapto a la herramienta adecuada para cada problema, ya sea SQL, NoSQL, Java o Python.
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
                                        <span className="h-px w-2.5 shrink-0 bg-line transition-all duration-300 group-hover:w-5 group-hover:bg-accent md:w-3 md:group-hover:w-6" aria-hidden="true" />
                                        <span>{tech.name}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
