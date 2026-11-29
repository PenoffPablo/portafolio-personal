import ImageCarousel from './ImageCarousel';
import TextBlurReveal from './TextBlurReveal';
import { LockIcon } from './icons';
import useInView from '../hooks/useInView';

const pad = (n) => String(n).padStart(2, '0');

const ProjectRow = ({ project, index, linkLabel, privateLabelText }) => {
    const [ref, isInView] = useInView();
    const flipped = index % 2 === 1;

    return (
        <article
            ref={ref}
            className={`reveal ${isInView ? 'is-in' : ''} group grid gap-8 border-t border-line py-12 md:grid-cols-12 md:gap-10 md:py-16`}
        >
            <div className={`flex flex-col md:col-span-6 ${flipped ? 'md:order-2 md:col-start-7' : ''}`}>
                <span className="font-mono text-sm text-accent">{pad(index + 1)}</span>

                <h3 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight text-paper transition-colors duration-300 group-hover:text-accent md:text-[2.6rem]">
                    {project.title}
                </h3>

                <p className="mt-5 max-w-xl leading-relaxed text-muted">{project.description}</p>

                <p className="kicker mt-6 flex flex-wrap gap-x-3 gap-y-1">
                    {project.tech.map((tech, i) => (
                        <span key={tech} className="flex gap-3">
                            <span className="text-paper/80">{tech}</span>
                            {i < project.tech.length - 1 && <span aria-hidden="true">/</span>}
                        </span>
                    ))}
                </p>

                <div className="mt-auto pt-8">
                    {project.url ? (
                        <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/link inline-flex items-center gap-3 rounded-full border border-line px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:border-accent hover:bg-accent hover:text-ink"
                        >
                            {linkLabel}
                            <span className="transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5">↗</span>
                        </a>
                    ) : (
                        <span className="inline-flex cursor-not-allowed select-none items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm text-muted" title={privateLabelText}>
                            {privateLabelText}
                            <LockIcon />
                        </span>
                    )}
                </div>
            </div>

            <div className={`md:col-span-6 ${flipped ? 'md:order-1 md:col-start-1' : ''}`}>
                <div className="relative h-96 overflow-hidden rounded-2xl border border-line bg-surface">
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
}) => (
    <section id={id} className={`py-24 md:py-32 ${className}`}>
        <div className="mx-auto max-w-7xl px-5 md:px-10">
            <header className="mb-12 grid gap-6 md:mb-16 md:grid-cols-12 md:items-end">
                <div className="md:col-span-8">
                    <span className="kicker">({index}) — {kicker}</span>
                    <TextBlurReveal
                        as="h2"
                        text={[
                            { text: title },
                            { text: titleAccent, className: 'font-serif font-normal italic text-accent' },
                        ]}
                        className="mt-4 font-display text-5xl font-bold leading-[0.95] tracking-tighter md:text-7xl"
                    />
                </div>
                <div className="md:col-span-4">
                    <p className="text-muted md:text-right">{subtitle}</p>
                    <p className="kicker mt-3 md:text-right">{pad(projects.length)} proyectos</p>
                </div>
            </header>

            <div className="border-b border-line">
                {projects.map((project, i) => (
                    <ProjectRow
                        key={project.title}
                        project={project}
                        index={i}
                        linkLabel={linkLabel}
                        privateLabelText={privateLabelText}
                    />
                ))}
            </div>
        </div>
    </section>
);

export default ProjectSection;
