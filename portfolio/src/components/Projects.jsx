import ProjectSection from './ProjectSection';
import { professionalProjects } from '../data/projectsData';

const Projects = () => (
    <ProjectSection
        id="trabajos"
        index="01"
        kicker="Trabajos"
        title="Mis"
        titleAccent="Trabajos"
        subtitle="Soluciones reales a problemas complejos."
        projects={professionalProjects}
        linkLabel="Visitar Sitio"
        privateLabelText="Sistema Privado"
    />
);

export default Projects;
