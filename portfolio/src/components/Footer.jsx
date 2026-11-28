import useInView from '../hooks/useInView';

const Footer = () => {
    const [ref, isInView] = useInView();

    return (
        <footer id="contacto" className="bg-slate-950 py-12 border-t border-slate-800 text-center">
            <div
                ref={ref}
                className={`max-w-7xl mx-auto px-4 transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                    }`}
            >
                {/* Llamada a la acción */}
                <h3 className="text-2xl font-bold text-white mb-6">
                    ¿Tienes un proyecto en mente?
                </h3>
                <p className="text-gray-400 mb-8 max-w-md mx-auto">
                    Actualmente estoy abierto a nuevas oportunidades.
                    Si buscas un desarrollador comprometido, hablemos.
                </p>

                {/* Botón de Email — CAMBIÁ ESTE EMAIL POR EL TUYO */}
                <a
                    href="mailto:pablopenoff@hotmail.com"
                    className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full transition-all hover:scale-105 shadow-lg shadow-blue-500/30 mb-12"
                >
                    Envíame un correo
                </a>

                {/* Redes Sociales */}
                <div className="flex justify-center gap-8 mb-8">
                    {/* GitHub */}
                    <a href="https://github.com/PenoffPablo" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition transform hover:scale-110" aria-label="GitHub">
                        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                        </svg>
                    </a>

                    {/* LinkedIn */}
                    <a href="https://linkedin.com/in/pablopenoff" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-500 transition transform hover:scale-110" aria-label="LinkedIn">
                        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
                        </svg>
                    </a>
                </div>

                <p className="text-gray-600 text-sm">
                    &copy; {new Date().getFullYear()} Penoff Pablo. Todos los derechos reservados.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
