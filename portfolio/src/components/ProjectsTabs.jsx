import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import ProjectSection from './ProjectSection';
import { professionalProjects, personalProjects, universityProjects } from '../data/projectsData';

const tabs = [
    {
        id: 'trabajos',
        label: 'Trabajos',
        index: '01',
        kicker: 'Trabajos',
        title: 'Mis',
        titleAccent: 'Trabajos',
        subtitle: 'Sistemas desarrollados para empresas, comercios y equipamiento de estudio.',
        projects: professionalProjects,
        linkLabel: 'Visitar Sitio',
        privateLabelText: 'Sistema Privado',
    },
    {
        id: 'personales',
        label: 'Personales',
        index: '02',
        kicker: 'Personal',
        title: 'Proyectos',
        titleAccent: 'Personales',
        subtitle: 'Productos propios que diseño y desarrollo de punta a punta, por fuera de clientes y de la facultad.',
        projects: personalProjects,
        linkLabel: 'Ver Proyecto',
        privateLabelText: 'Repositorio Privado',
    },
    {
        id: 'universidad',
        label: 'Universidad',
        index: '03',
        kicker: 'Académico',
        title: 'Proyectos',
        titleAccent: 'Universitarios',
        subtitle: 'Trabajos académicos de la Tecnicatura en Desarrollo de Software (ITU UNCUYO), enfocados en arquitectura backend, aplicaciones móviles y sistemas de gestión.',
        projects: universityProjects,
        linkLabel: 'Ver Proyecto',
        privateLabelText: 'Proyecto Académico',
    },
];

const ProjectsTabs = () => {
    const [activeTab, setActiveTab] = useState(0);
    const tabRefs = useRef({});
    const navRef = useRef(null);

    // Update underline position
    const updateUnderline = () => {
        const el = tabRefs.current[activeTab];
        if (!el) return;
        const parent = el.parentElement;
        parent.style.setProperty('--line-left', `${el.offsetLeft}px`);
        parent.style.setProperty('--line-width', `${el.offsetWidth}px`);
    };

    useLayoutEffect(() => {
        updateUnderline();
    }, [activeTab]);

    // Recalculate on window resize (e.g., mobile rotation)
    useEffect(() => {
        const onResize = () => updateUnderline();
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
    }, [activeTab]);

    return (
        <section id="proyectos" className="border-t border-line">
            <div className="mx-auto max-w-7xl px-5 md:px-10">
                
                {/* Selector de categorías destacado - responsive, sin desbordar */}
                <nav 
                    ref={navRef}
                    aria-label="Categorías de proyectos" 
                    className="relative flex justify-center gap-1 sm:gap-4 md:gap-8 mb-12 md:mb-16 mt-8 md:mt-12 p-2 sm:p-4 md:p-6 rounded-2xl border border-edge/50 bg-surface/40 backdrop-blur-sm w-fit max-w-full mx-auto overflow-x-auto"
                    style={{ '--line-left': 0, '--line-width': 0 }}
                >
                    {/* Línea de acento animada */}
                    <span
                        aria-hidden="true"
                        className="absolute bottom-0 left-0 h-0.5 bg-accent transition-all duration-500 ease-[cubic-bezier(.2,.9,.2,1)]"
                        style={{ left: 'var(--line-left)', width: 'var(--line-width)' }}
                    />
                    {tabs.map((tab, i) => (
                        <button
                            key={tab.id}
                            ref={(el) => { tabRefs.current[i] = el; }}
                            type="button"
                            onClick={() => setActiveTab(i)}
                            className={`relative z-10 flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-2.5 font-mono text-[11px] sm:text-xs font-medium uppercase tracking-[0.08em] sm:tracking-[0.11em] whitespace-nowrap transition-all duration-300 ${
                                i === activeTab 
                                    ? 'text-accent' 
                                    : 'text-paper/60 hover:text-paper/90'
                            }`}
                            aria-current={i === activeTab ? 'page' : undefined}
                        >
                            {tab.label}
                            <span className={`text-[9px] sm:text-[10px] font-mono tabular-nums transition-opacity duration-300 ${
                                i === activeTab ? 'text-accent/80' : 'text-muted/60'
                            }`}>
                                ({tab.projects.length})
                            </span>
                        </button>
                    ))}
                </nav>
            </div>

            {/* Panel activo */}
            <ProjectSection
                id={tabs[activeTab].id}
                index={tabs[activeTab].index}
                kicker={tabs[activeTab].kicker}
                title={tabs[activeTab].title}
                titleAccent={tabs[activeTab].titleAccent}
                subtitle={tabs[activeTab].subtitle}
                projects={tabs[activeTab].projects}
                linkLabel={tabs[activeTab].linkLabel}
                privateLabelText={tabs[activeTab].privateLabelText}
            />
        </section>
    );
};

export default ProjectsTabs;