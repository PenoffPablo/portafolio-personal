import ProjectSection from './ProjectSection';
import { professionalProjects } from '../data/projectsData';

const Projects = () => (
    <ProjectSection
        id="trabajos"
        title="Mis"
        titleAccent="Trabajos"
        subtitle="Soluciones reales a problemas complejos."
        projects={professionalProjects}
        accentColor="blue"
        bgClass="bg-slate-900"
        linkLabel="Visitar Sitio"
        privateLabelText="Sistema Privado"
    />
);

export default Projects;
