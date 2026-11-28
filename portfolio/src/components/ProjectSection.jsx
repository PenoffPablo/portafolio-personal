import ImageCarousel from './ImageCarousel';
import { ExternalLinkIcon, LockIcon } from './icons';
import useInView from '../hooks/useInView';

const colorMap = {
    blue: {
        titleText: 'text-blue-500',
        divider: 'bg-blue-500',
        hoverShadow: 'hover:shadow-blue-500/20',
        hoverTitle: 'group-hover:text-blue-400',
        techBg: 'bg-blue-500/10',
        techText: 'text-blue-400',
        techBorder: 'border-blue-500/20',
        btnBg: 'bg-blue-600 hover:bg-blue-500',
        btnShadow: 'shadow-blue-600/20',
        cardBg: 'bg-slate-800',
    },
    purple: {
        titleText: 'text-purple-500',
        divider: 'bg-purple-500',
        hoverShadow: 'hover:shadow-purple-500/20',
        hoverTitle: 'group-hover:text-purple-400',
        techBg: 'bg-purple-500/10',
        techText: 'text-purple-400',
        techBorder: 'border-purple-500/20',
        btnBg: 'bg-purple-600 hover:bg-purple-500',
        btnShadow: 'shadow-purple-600/20',
        cardBg: 'bg-slate-900',
    },
};

const ProjectSection = ({
    id,
    title,
    titleAccent,
    subtitle,
    projects,
    accentColor = 'blue',
    bgClass = 'bg-slate-900',
    linkLabel = 'Visitar Sitio',
    privateLabelText = 'Sistema Privado',
}) => {
    const [ref, isInView] = useInView();
    const c = colorMap[accentColor] || colorMap.blue;

    return (
        <section id={id} className={`py-20 ${bgClass} text-white`}>
            <div
                ref={ref}
                className={`max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-700 ${
                    isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
            >
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        {title} <span className={c.titleText}>{titleAccent}</span>
                    </h2>
                    <div className={`w-24 h-1 ${c.divider} mx-auto rounded-full`}></div>
                    <p className="mt-4 text-gray-400 max-w-2xl mx-auto">{subtitle}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {projects.map((project) => (
                        <div
                            key={project.title}
                            className={`${c.cardBg} rounded-2xl overflow-hidden shadow-2xl ${c.hoverShadow} transition-all duration-500 transform hover:-translate-y-2 border border-slate-700/50 group h-full flex flex-col`}
                        >
                            <div className="relative overflow-hidden h-96 bg-slate-950">
                                <ImageCarousel images={project.images} title={project.title} />
                            </div>

                            <div className="p-6 flex flex-col flex-grow">
                                <h3 className={`text-xl font-bold mb-3 text-white ${c.hoverTitle} transition-colors`}>
                                    {project.title}
                                </h3>
                                <p className="text-gray-400 text-sm mb-5 leading-relaxed flex-grow">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mb-5">
                                    {project.tech.map((tech) => (
                                        <span
                                            key={tech}
                                            className={`px-3 py-1 text-[10px] font-bold tracking-wider uppercase ${c.techBg} ${c.techText} rounded-lg border ${c.techBorder}`}
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                {project.url ? (
                                    <a
                                        href={project.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={`inline-flex items-center justify-center gap-2 ${c.btnBg} text-white px-5 py-2.5 rounded-xl shadow-lg transition-all font-semibold text-sm w-full hover:scale-[1.02] ${c.btnShadow}`}
                                    >
                                        {linkLabel}
                                        <ExternalLinkIcon />
                                    </a>
                                ) : (
                                    <span
                                        className="inline-flex items-center justify-center gap-2 bg-slate-700/50 text-slate-400 px-5 py-2.5 rounded-xl border border-slate-600/50 font-semibold text-sm w-full cursor-not-allowed select-none"
                                        title={privateLabelText}
                                    >
                                        {privateLabelText}
                                        <LockIcon />
                                    </span>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProjectSection;
