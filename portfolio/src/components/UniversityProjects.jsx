import ProjectSection from './ProjectSection';
import { universityProjects } from '../data/projectsData';

const UniversityProjects = () => (
    <ProjectSection
        id="proyectos-universitarios"
        title="Proyectos"
        titleAccent="Universitarios"
        subtitle="Aplicando teoría y construyendo arquitecturas robustas en el ámbito académico."
        projects={universityProjects}
        accentColor="purple"
        bgClass="bg-slate-950 border-t border-slate-800"
        linkLabel="Ver Proyecto"
        privateLabelText="Proyecto Académico"
    />
);

export default UniversityProjects;
