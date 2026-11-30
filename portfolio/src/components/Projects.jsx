import ProjectSection from './ProjectSection';
import { professionalProjects } from '../data/projectsData';

const Projects = () => (
    <ProjectSection
        id="trabajos"
        index="01"
        kicker="Trabajos"
        title="Mis"
        titleAccent="Trabajos"
        subtitle="Sistemas desarrollados para empresas, comercios y equipamiento de estudio."
        projects={professionalProjects}
        linkLabel="Visitar Sitio"
        privateLabelText="Sistema Privado"
        className="border-t border-line"
    />
);

export default Projects;
