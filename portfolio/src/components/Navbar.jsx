import { useState } from 'react';
import useActiveSection from '../hooks/useActiveSection';

const sectionIds = ['inicio', 'trabajos', 'proyectos-universitarios', 'habilidades', 'contacto'];

const navLinks = [
    { href: '#inicio', label: 'Inicio', section: 'inicio', activeColor: 'text-blue-500', hoverColor: 'md:hover:text-blue-500' },
    { href: '#trabajos', label: 'Trabajos', section: 'trabajos', activeColor: 'text-blue-500', hoverColor: 'md:hover:text-blue-500' },
    { href: '#proyectos-universitarios', label: 'Universidad', section: 'proyectos-universitarios', activeColor: 'text-purple-500', hoverColor: 'md:hover:text-purple-500' },
    { href: '#habilidades', label: 'Habilidades', section: 'habilidades', activeColor: 'text-blue-500', hoverColor: 'md:hover:text-blue-500' },
    { href: '#contacto', label: 'Contacto', section: 'contacto', activeColor: 'text-blue-500', hoverColor: 'md:hover:text-blue-500' },
];

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const activeSection = useActiveSection(sectionIds);

    return (
        <nav className="fixed w-full z-50 top-0 start-0 border-b border-gray-800 bg-slate-900/90 backdrop-blur-md">
            <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">

                {/* LOGO */}
                <a href="#inicio" className="flex items-center space-x-3 rtl:space-x-reverse">
                    <span className="self-center text-2xl font-semibold whitespace-nowrap text-white">
                        Mi<span className="text-blue-500"> Portfolio</span>
                    </span>
                </a>

                {/* BOTÓN HAMBURGUESA (Móvil) */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Abrir menú de navegación"
                    aria-expanded={isOpen}
                    className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-400 rounded-lg md:hidden hover:bg-gray-700 focus:outline-none"
                >
                    <svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 17 14">
                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M1 1h15M1 7h15M1 13h15" />
                    </svg>
                </button>

                {/* LINKS */}
                <div className={`${isOpen ? 'block' : 'hidden'} w-full md:block md:w-auto`}>
                    <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 border border-gray-700 rounded-lg bg-gray-800 md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-transparent">
                        {navLinks.map((link) => {
                            const isActive = link.section === activeSection;
                            return (
                                <li key={link.href}>
                                    <a
                                        href={link.href}
                                        onClick={() => setIsOpen(false)}
                                        className={`block py-2 px-3 rounded md:p-0 transition-colors ${
                                            isActive
                                                ? `${link.activeColor} font-bold`
                                                : `text-gray-300 hover:bg-gray-700 md:hover:bg-transparent md:border-0 ${link.hoverColor}`
                                        }`}
                                        {...(isActive ? { 'aria-current': 'page' } : {})}
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
