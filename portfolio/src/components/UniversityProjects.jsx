import ProjectSection from './ProjectSection';
import { universityProjects } from '../data/projectsData';

const UniversityProjects = () => (
    <ProjectSection
        id="proyectos-universitarios"
        index="03"
        kicker="Académico"
        title="Proyectos"
        titleAccent="Universitarios"
        subtitle="Trabajos académicos de la Tecnicatura en Desarrollo de Software (ITU UNCUYO), enfocados en arquitectura backend, aplicaciones móviles y sistemas de gestión."
        projects={universityProjects}
        linkLabel="Ver Proyecto"
        privateLabelText="Proyecto Académico"
        className="border-t border-line"
    />
);

export default UniversityProjects;
