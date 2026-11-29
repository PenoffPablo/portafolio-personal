import ProjectSection from './ProjectSection';
import { universityProjects } from '../data/projectsData';

const UniversityProjects = () => (
    <ProjectSection
        id="proyectos-universitarios"
        index="02"
        kicker="Académico"
        title="Proyectos"
        titleAccent="Universitarios"
        subtitle="Aplicando teoría y construyendo arquitecturas robustas en el ámbito académico."
        projects={universityProjects}
        linkLabel="Ver Proyecto"
        privateLabelText="Proyecto Académico"
        className="border-t border-line"
    />
);

export default UniversityProjects;
