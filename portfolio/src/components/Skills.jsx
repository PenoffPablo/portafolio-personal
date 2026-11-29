import useInView from '../hooks/useInView';
import TextBlurReveal from './TextBlurReveal';
import { skills } from '../data/skillsData';

const Skills = () => {
    const [ref, isInView] = useInView();

    return (
        <section id="habilidades" className="border-t border-line py-24 md:py-32">
            <div className="mx-auto max-w-7xl px-5 md:px-10">
                <header className="mb-14 grid gap-6 md:mb-20 md:grid-cols-12 md:items-end">
                    <div className="md:col-span-7">
                        <span className="kicker">(03) — Stack</span>
                        <TextBlurReveal
                            as="h2"
                            text={[
                                { text: 'Mis' },
                                { text: 'Habilidades', className: 'font-serif font-normal italic text-accent' },
                            ]}
                            className="mt-4 font-display text-5xl font-bold leading-[0.95] tracking-tighter md:text-7xl"
                        />
                    </div>
                    <p className="text-muted md:col-span-5 md:text-right">
                        Stack tecnológico diverso. Me adapto a la herramienta adecuada para cada problema, ya sea SQL, NoSQL, Java o Python.
                    </p>
                </header>

                <div
                    ref={ref}
                    className={`reveal ${isInView ? 'is-in' : ''} grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4`}
                >
                    {skills.map((group, gi) => (
                        <div key={group.category} className="border-t border-line pt-6">
                            <div className="flex items-baseline justify-between">
                                <h3 className="kicker text-paper">{group.category}</h3>
                                <span className="font-mono text-xs text-accent">0{gi + 1}</span>
                            </div>
                            <ul className="mt-6 space-y-3">
                                {group.technologies.map((tech) => (
                                    <li
                                        key={tech.name}
                                        className="group flex items-center gap-3 font-display text-xl text-paper/90 transition-colors hover:text-accent"
                                    >
                                        <span className="h-px w-3 bg-line transition-all duration-300 group-hover:w-6 group-hover:bg-accent" aria-hidden="true" />
                                        {tech.name}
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
