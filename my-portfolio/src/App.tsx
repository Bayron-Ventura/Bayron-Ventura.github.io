import { useState, useEffect } from 'react';
import { Mail, MapPin, ExternalLink, Code2, Database, Server, Layers, ChevronDown } from 'lucide-react';

export default function Portfolio() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const skills = {
    frontend: [
      { name: 'React', level: 'Intermedio' },
      { name: 'Vue.js', level: 'Básico' },
      { name: 'Angular', level: 'Básico' },
      { name: 'HTML/CSS', level: 'Avanzado' },
      { name: 'JavaScript/TypeScript', level: 'Intermedio' },
      { name: 'Bootstrap', level: 'Avanzado' }
    ],
    backend: [
      { name: 'Django/DRF', level: 'Intermedio' },
      { name: 'Laravel', level: 'Intermedio' },
      { name: 'Node.js/Express', level: 'Intermedio' },
      { name: 'Flask', level: 'Básico' },
      { name: 'PHP', level: 'Intermedio' }
    ],
    databases: [
      { name: 'MySQL', level: 'Intermedio' },
      { name: 'PostgreSQL', level: 'Intermedio' },
      { name: 'MongoDB', level: 'Básico' },
      { name: 'Firebase', level: 'Básico' }
    ],
    tools: [
      { name: 'Docker', level: 'Básico' },
      { name: 'Git/GitHub', level: 'Intermedio' },
      { name: 'REST APIs', level: 'Avanzado' },
      { name: 'Unity', level: 'Intermedio' }
    ]
  };

  const experience = [
    {
      company: 'DMC',
      position: 'Desarrollador',
      period: '08/2025 - 11/2025',
      location: 'Av. Portales 3450',
      achievements: [
        'Captura de datos meteorológicos con sensores y loggers en tiempo real',
        'Diseño e implementación de API REST en Django',
        'Desarrollo de interfaz web en Laravel para visualización dinámica',
        'Arquitectura cliente-servidor distribuida'
      ]
    },
    {
      company: 'DGAC',
      position: 'Desarrollador',
      period: '02/2024 - 04/2024',
      location: 'Eliodoro Yáñez 2376',
      achievements: [
        'Programación en PHP, HTML, CSS y JavaScript',
        'Base de datos relacional MySQL optimizada',
        'Integración TCPDF para generación automática de PDFs',
        'Automatización de correos de confirmación'
      ]
    },
    {
      company: 'CITT - Duoc UC',
      position: 'Desarrollador',
      period: '03/2023 - 12/2024',
      location: 'San Bernardo',
      achievements: [
        'Sistemas de automatización para instituciones y pymes',
        'Desarrollo de juego VR en Unity para educación técnica',
        'Metodologías ágiles y desarrollo colaborativo',
        'Integración de sensores y microcontroladores'
      ]
    }
  ];

  const projects = [
    {
      title: 'Sistema Meteorológico DMC',
      description: 'Plataforma completa de captura, procesamiento y visualización de datos meteorológicos con arquitectura distribuida.',
      tech: ['Django', 'Laravel', 'MySQL', 'API REST'],
      link: '#'
    },
    {
      title: 'Sistema de Votación DGAC',
      description: 'Sistema integral de propuestas y validaciones con generación automática de documentos y notificaciones.',
      tech: ['PHP', 'MySQL', 'TCPDF', 'JavaScript'],
      link: '#'
    },
    {
      title: 'Juego VR Educativo',
      description: 'Experiencia de realidad virtual desarrollada en Unity para enseñanza de conceptos técnicos mediante mecánicas interactivas.',
      tech: ['Unity', 'C#', 'VR', '3D'],
      link: '#'
    }
  ];

  const GithubIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
    </svg>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-x-hidden w-screen">
      <style>{`
        /* Estilizar scrollbar */
        ::-webkit-scrollbar {
          width: 10px;
        }
        ::-webkit-scrollbar-track {
          background: #0f172a;
        }
        ::-webkit-scrollbar-thumb {
          background: #334155;
          border-radius: 5px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #475569;
        }
        /* Para Firefox */
        * {
          scrollbar-width: thin;
          scrollbar-color: #334155 #0f172a;
        }
        /* Forzar fondo en toda la página */
        body, html {
          background: linear-gradient(to bottom right, #0f172a, #1e293b, #0f172a) !important;
          margin: 0;
          padding: 0;
          width: 100%;
          overflow-x: hidden;
        }
      `}</style>
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrollY > 50 ? 'bg-slate-900/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            BV
          </h1>
          <div className="hidden md:flex gap-6">
            <a href="#home" className="hover:text-cyan-400 transition-colors">Inicio</a>
            <a href="#skills" className="hover:text-cyan-400 transition-colors">Habilidades</a>
            <a href="#experience" className="hover:text-cyan-400 transition-colors">Experiencia</a>
            <a href="#projects" className="hover:text-cyan-400 transition-colors">Proyectos</a>
            <a href="#contact" className="hover:text-cyan-400 transition-colors">Contacto</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden w-full">
        <div className="absolute inset-0 w-full h-full -z-0">
          <div className="absolute w-[1200px] h-[1200px] bg-cyan-500/30 rounded-full blur-3xl -top-60 -left-60 animate-pulse"></div>
          <div className="absolute w-[1200px] h-[1200px] bg-blue-500/30 rounded-full blur-3xl -bottom-60 -right-60 animate-pulse" style={{animationDelay: '1s'}}></div>
          <div className="absolute w-[1400px] h-[1400px] bg-purple-500/20 rounded-full blur-3xl top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" style={{animationDelay: '2s'}}></div>
          <div className="absolute w-[1000px] h-[1000px] bg-indigo-500/20 rounded-full blur-3xl top-1/4 right-1/4 animate-pulse" style={{animationDelay: '0.5s'}}></div>
        </div>
        
        <div className="max-w-4xl text-center relative z-10">
          <div className="mb-6">
            <span className="text-cyan-400 text-lg font-semibold">Hola, soy</span>
          </div>
          <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
            Bayron Ventura
          </h1>
          <h2 className="text-3xl md:text-4xl font-semibold text-slate-300 mb-6">
            Desarrollador Full-Stack
          </h2>
          <p className="text-xl text-slate-400 mb-8 max-w-2xl mx-auto leading-relaxed">
            Estudiante de Ingeniería en Informática especializado en desarrollo web, APIs REST y arquitecturas distribuidas. 
            Apasionado por crear soluciones tecnológicas innovadoras y eficientes.
          </p>
          <div className="flex gap-4 justify-center mb-12">
            <a href="https://github.com/Bayron-Ventura" target="_blank" rel="noopener noreferrer" 
               className="bg-slate-800 hover:bg-slate-700 px-6 py-3 rounded-lg flex items-center gap-2 transition-all hover:scale-105">
              <GithubIcon />
              GitHub
            </a>
            <a href="mailto:bayron.ventura15@gmail.com" 
               className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 px-6 py-3 rounded-lg flex items-center gap-2 transition-all hover:scale-105">
              <Mail size={20} />
              Contactar
            </a>
          </div>
          <div className="flex items-center justify-center gap-2 text-slate-400">
            <MapPin size={18} />
            <span>San Bernardo, Chile</span>
          </div>
        </div>

        <a href="#skills" className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown size={32} className="text-cyan-400" />
        </a>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-6 w-full">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">Habilidades Técnicas</h2>
          <p className="text-center text-slate-400 mb-12">Tecnologías y herramientas que domino</p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700 hover:border-cyan-500 transition-all hover:transform hover:scale-105">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-cyan-500/20 rounded-lg">
                  <Code2 className="text-cyan-400" size={24} />
                </div>
                <h3 className="text-xl font-semibold">Frontend</h3>
              </div>
              <div className="space-y-3">
                {skills.frontend.map((skill, idx) => (
                  <div key={idx} className="flex justify-between items-center">
                    <span className="text-slate-300">{skill.name}</span>
                    <span className="text-xs text-cyan-400 bg-cyan-500/10 px-2 py-1 rounded">{skill.level}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700 hover:border-blue-500 transition-all hover:transform hover:scale-105">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-blue-500/20 rounded-lg">
                  <Server className="text-blue-400" size={24} />
                </div>
                <h3 className="text-xl font-semibold">Backend</h3>
              </div>
              <div className="space-y-3">
                {skills.backend.map((skill, idx) => (
                  <div key={idx} className="flex justify-between items-center">
                    <span className="text-slate-300">{skill.name}</span>
                    <span className="text-xs text-blue-400 bg-blue-500/10 px-2 py-1 rounded">{skill.level}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700 hover:border-purple-500 transition-all hover:transform hover:scale-105">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-purple-500/20 rounded-lg">
                  <Database className="text-purple-400" size={24} />
                </div>
                <h3 className="text-xl font-semibold">Databases</h3>
              </div>
              <div className="space-y-3">
                {skills.databases.map((skill, idx) => (
                  <div key={idx} className="flex justify-between items-center">
                    <span className="text-slate-300">{skill.name}</span>
                    <span className="text-xs text-purple-400 bg-purple-500/10 px-2 py-1 rounded">{skill.level}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700 hover:border-green-500 transition-all hover:transform hover:scale-105">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-green-500/20 rounded-lg">
                  <Layers className="text-green-400" size={24} />
                </div>
                <h3 className="text-xl font-semibold">Tools</h3>
              </div>
              <div className="space-y-3">
                {skills.tools.map((skill, idx) => (
                  <div key={idx} className="flex justify-between items-center">
                    <span className="text-slate-300">{skill.name}</span>
                    <span className="text-xs text-green-400 bg-green-500/10 px-2 py-1 rounded">{skill.level}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-6 bg-slate-800/30 w-full">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">Experiencia Profesional</h2>
          <p className="text-center text-slate-400 mb-12">Mi trayectoria como desarrollador</p>
          
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500 via-blue-500 to-purple-500"></div>
            
            {experience.map((exp, idx) => (
              <div key={idx} className="relative pl-20 pb-12 last:pb-0">
                <div className="absolute left-5 top-0 w-6 h-6 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full border-4 border-slate-900"></div>
                
                <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700 hover:border-cyan-500 transition-all">
                  <div className="flex flex-wrap justify-between items-start mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-cyan-400">{exp.company}</h3>
                      <p className="text-lg text-slate-300">{exp.position}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-slate-400">{exp.period}</p>
                      <p className="text-sm text-slate-500">{exp.location}</p>
                    </div>
                  </div>
                  <ul className="space-y-2">
                    {exp.achievements.map((achievement, i) => (
                      <li key={i} className="flex gap-2 text-slate-300">
                        <span className="text-cyan-400 mt-1.5">•</span>
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6 w-full">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">Proyectos Destacados</h2>
          <p className="text-center text-slate-400 mb-12">Algunos de mis trabajos más relevantes</p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, idx) => (
              <div key={idx} className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700 hover:border-cyan-500 transition-all hover:transform hover:scale-105 flex flex-col">
                <h3 className="text-xl font-bold mb-3 text-cyan-400">{project.title}</h3>
                <p className="text-slate-300 mb-4 flex-grow">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="text-xs bg-slate-700 px-3 py-1 rounded-full text-slate-300">
                      {tech}
                    </span>
                  ))}
                </div>
                <a href={project.link} className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors">
                  Ver más <ExternalLink size={16} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-slate-800/30 w-full">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Trabajemos Juntos</h2>
          <p className="text-xl text-slate-400 mb-8">
            ¿Tienes un proyecto en mente? Hablemos sobre cómo puedo ayudarte
          </p>
          
          <div className="flex flex-wrap justify-center gap-6 mb-8">
            <a href="mailto:bayron.ventura15@gmail.com" 
               className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 px-6 py-3 rounded-lg transition-all hover:scale-105">
              <Mail size={20} />
              bayron.ventura15@gmail.com
            </a>
            <a href="https://github.com/Bayron-Ventura" target="_blank" rel="noopener noreferrer"
               className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 px-6 py-3 rounded-lg transition-all hover:scale-105">
              <GithubIcon />
              GitHub
            </a>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-slate-700">
            <h3 className="text-xl font-semibold mb-4">Información de Contacto</h3>
            <div className="grid md:grid-cols-2 gap-4 text-left">
              <div>
                <p className="text-slate-400 text-sm mb-1">Email</p>
                <p className="text-slate-200">bayron.ventura15@gmail.com</p>
              </div>
              <div>
                <p className="text-slate-400 text-sm mb-1">Teléfono</p>
                <p className="text-slate-200">+56 9 357 503 44</p>
              </div>
              <div>
                <p className="text-slate-400 text-sm mb-1">Ubicación</p>
                <p className="text-slate-200">San Bernardo, Chile</p>
              </div>
              <div>
                <p className="text-slate-400 text-sm mb-1">RUT</p>
                <p className="text-slate-200">21.335.115-K</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-slate-800 w-full">
        <div className="max-w-6xl mx-auto text-center text-slate-400">
          <p>© 2025 Bayron Antonio Ventura González. Todos los derechos reservados.</p>
          <p className="text-sm mt-2">Desarrollado con React + Tailwind CSS</p>
        </div>
      </footer>
    </div>
  );
}