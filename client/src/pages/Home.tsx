/**
 * Neo-Brutalist Portfolio Design
 * - Thick black borders (4-6px)
 * - Hard drop shadows (8px offset, no blur)
 * - High contrast colors: yellow (#FFE500), lime (#BFFF00), magenta (#FF006E)
 * - Asymmetric grid layout with overlapping elements
 * - Space Grotesk for headings, IBM Plex Sans for body, JetBrains Mono for tech tags
 */

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Github, Linkedin, Mail, ExternalLink, Code2, Palette, Smartphone } from "lucide-react";

export default function Home() {
  const projects = [
    {
      title: "Plataforma E-Commerce",
      description: "Sistema completo de comercio electrónico con carrito, pagos y panel de administración.",
      image: "/images/project-web-design.png",
      tech: ["React", "TypeScript", "Tailwind"],
      color: "bg-[#FFE500]"
    },
    {
      title: "App Móvil Fitness",
      description: "Aplicación responsive para seguimiento de ejercicios y nutrición con gráficos interactivos.",
      image: "/images/project-app-dev.png",
      tech: ["React Native", "Node.js", "MongoDB"],
      color: "bg-[#FF006E]"
    },
    {
      title: "Dashboard Analytics",
      description: "Panel de control con visualización de datos en tiempo real y reportes personalizados.",
      image: "/images/project-dashboard.png",
      tech: ["Vue.js", "D3.js", "Firebase"],
      color: "bg-[#BFFF00]"
    }
  ];

  const skills = [
    { icon: Code2, name: "Desarrollo", items: ["React", "Vue", "TypeScript", "Next.js"] },
    { icon: Palette, name: "Diseño", items: ["Tailwind", "Figma", "CSS3", "Responsive"] },
    { icon: Smartphone, name: "Mobile", items: ["React Native", "PWA", "iOS", "Android"] }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header/Navigation */}
      <header className="border-b-4 border-foreground bg-card">
        <div className="container py-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold">DEV.PORTFOLIO</h1>
          <nav className="flex gap-4">
            <Button 
              variant="ghost" 
              className="font-bold hover:bg-primary hover:text-primary-foreground transition-none"
              onClick={() => document.getElementById('proyectos')?.scrollIntoView({ behavior: 'smooth' })}
            >
              PROYECTOS
            </Button>
            <Button 
              variant="ghost" 
              className="font-bold hover:bg-primary hover:text-primary-foreground transition-none"
              onClick={() => document.getElementById('habilidades')?.scrollIntoView({ behavior: 'smooth' })}
            >
              HABILIDADES
            </Button>
            <Button 
              variant="ghost" 
              className="font-bold hover:bg-primary hover:text-primary-foreground transition-none"
              onClick={() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })}
            >
              CONTACTO
            </Button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b-4 border-foreground">
        <div className="container py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 z-10">
              <div className="inline-block border-4 border-foreground bg-primary px-4 py-2 brutal-shadow-sm">
                <p className="font-mono font-medium text-sm">DESARROLLADOR FRONT-END</p>
              </div>
              <h1 className="text-6xl lg:text-7xl font-bold leading-tight tracking-tight">
                CREANDO
                <br />
                <span className="inline-block border-4 border-foreground bg-secondary px-4 mt-2">
                  EXPERIENCIAS
                </span>
                <br />
                DIGITALES
              </h1>
              <p className="text-xl leading-relaxed max-w-lg">
                Especializado en construir interfaces web modernas, accesibles y de alto rendimiento que transforman ideas en productos digitales excepcionales.
              </p>
              <div className="flex gap-4 flex-wrap">
                <Button 
                  size="lg" 
                  className="border-4 border-foreground bg-primary text-primary-foreground hover:bg-primary/90 brutal-shadow-hover font-bold text-lg px-8 transition-none"
                  onClick={() => document.getElementById('proyectos')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  VER PROYECTOS
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-4 border-foreground bg-card hover:bg-muted brutal-shadow-hover font-bold text-lg px-8 transition-none"
                  onClick={() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  CONTACTAR
                </Button>
              </div>
            </div>
            <div className="relative lg:absolute lg:right-0 lg:top-1/2 lg:-translate-y-1/2 lg:w-1/2">
              <img 
                src="/images/hero-abstract.png" 
                alt="Abstract geometric design" 
                className="w-full border-4 border-foreground brutal-shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="proyectos" className="py-20 lg:py-32 border-b-4 border-foreground">
        <div className="container">
          <div className="mb-16">
            <h2 className="text-5xl lg:text-6xl font-bold mb-4">PROYECTOS DESTACADOS</h2>
            <div className="w-32 h-2 bg-primary border-2 border-foreground"></div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card 
                key={index}
                className="border-4 border-foreground brutal-shadow overflow-hidden hover:brutal-shadow-hover transition-all duration-150 bg-card"
              >
                <div className={`h-48 border-b-4 border-foreground ${project.color} flex items-center justify-center overflow-hidden`}>
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 space-y-4">
                  <h3 className="text-2xl font-bold">{project.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, i) => (
                      <span 
                        key={i}
                        className="font-mono text-sm border-2 border-foreground bg-muted px-3 py-1 font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <Button 
                    variant="outline" 
                    className="w-full border-4 border-foreground bg-card hover:bg-primary hover:text-primary-foreground font-bold transition-none mt-4"
                  >
                    VER DETALLES <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="habilidades" className="py-20 lg:py-32 bg-card border-b-4 border-foreground relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10">
          <img 
            src="/images/skills-abstract.png" 
            alt="Skills background" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container relative z-10">
          <div className="mb-16">
            <h2 className="text-5xl lg:text-6xl font-bold mb-4">HABILIDADES</h2>
            <div className="w-32 h-2 bg-secondary border-2 border-foreground"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {skills.map((skill, index) => (
              <div 
                key={index}
                className="border-4 border-foreground bg-background brutal-shadow p-8 space-y-6"
              >
                <div className="w-16 h-16 border-4 border-foreground bg-primary flex items-center justify-center brutal-shadow-sm">
                  <skill.icon className="w-8 h-8" />
                </div>
                <h3 className="text-3xl font-bold">{skill.name}</h3>
                <ul className="space-y-3">
                  {skill.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <div className="w-3 h-3 bg-foreground"></div>
                      <span className="text-lg font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" className="py-20 lg:py-32">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <div className="border-4 border-foreground bg-card brutal-shadow-lg p-12 space-y-8">
              <div>
                <h2 className="text-5xl lg:text-6xl font-bold mb-4">HABLEMOS</h2>
                <div className="w-32 h-2 bg-destructive border-2 border-foreground"></div>
              </div>
              
              <p className="text-xl leading-relaxed">
                ¿Tienes un proyecto en mente? Estoy disponible para colaboraciones y nuevas oportunidades. Conectemos y construyamos algo increíble juntos.
              </p>

              <div className="grid sm:grid-cols-3 gap-4">
                <Button 
                  size="lg"
                  className="border-4 border-foreground bg-primary text-primary-foreground hover:bg-primary/90 brutal-shadow-hover font-bold transition-none"
                  asChild
                >
                  <a href="mailto:dev@ejemplo.com">
                    <Mail className="mr-2 h-5 w-5" />
                    EMAIL
                  </a>
                </Button>
                <Button 
                  size="lg"
                  variant="outline"
                  className="border-4 border-foreground bg-card hover:bg-muted brutal-shadow-hover font-bold transition-none"
                  asChild
                >
                  <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                    <Github className="mr-2 h-5 w-5" />
                    GITHUB
                  </a>
                </Button>
                <Button 
                  size="lg"
                  variant="outline"
                  className="border-4 border-foreground bg-card hover:bg-muted brutal-shadow-hover font-bold transition-none"
                  asChild
                >
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                    <Linkedin className="mr-2 h-5 w-5" />
                    LINKEDIN
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t-4 border-foreground bg-foreground text-background py-8">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="font-bold text-lg">© 2026 DEV.PORTFOLIO</p>
            <p className="font-medium">Diseñado y desarrollado con pasión</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
