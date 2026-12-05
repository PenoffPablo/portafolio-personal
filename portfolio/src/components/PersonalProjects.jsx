import ProjectSection from './ProjectSection';
import { personalProjects } from '../data/projectsData';

const PersonalProjects = () => (
    <ProjectSection
        id="proyectos-personales"
        index="02"
        kicker="Personal"
        title="Proyectos"
        titleAccent="Personales"
        subtitle="Productos propios que diseño y desarrollo de punta a punta, por fuera de clientes y de la facultad."
        projects={personalProjects}
        linkLabel="Ver Proyecto"
        privateLabelText="Repositorio Privado"
        className="border-t border-line"
    />
);

export default PersonalProjects;
