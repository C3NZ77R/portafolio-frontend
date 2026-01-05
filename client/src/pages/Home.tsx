/**
 * Dark Portfolio Design with Neon Pink Theme
 * - Dark background (#0a0a0a)
 * - Neon pink primary color (#FF10F0)
 * - Modern card-based layout
 * - Smooth animations and hover effects
 */

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Github, 
  Linkedin, 
  Mail, 
  Twitter,
  Code2, 
  Palette, 
  Smartphone,
  Layers,
  Zap,
  Globe,
  Download,
  Send
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function Home() {
  const [activeFilter, setActiveFilter] = useState("All");


  const stats = [
    { label: "Experiencia", value: "5+" },
    { label: "Proyectos", value: "50+" },
    { label: "Clientes", value: "30+" }
  ];

  const services = [
    {
      icon: Code2,
      title: "Desarrollo Web",
      description: "Creación de sitios web modernos y responsivos con las últimas tecnologías"
    },
    {
      icon: Smartphone,
      title: "Aplicaciones Móviles",
      description: "Desarrollo de apps nativas y multiplataforma para iOS y Android"
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      description: "Diseño de interfaces intuitivas y experiencias de usuario excepcionales"
    },
    {
      icon: Layers,
      title: "Frontend Development",
      description: "Implementación de interfaces interactivas con React, Vue y Angular"
    },
    {
      icon: Zap,
      title: "Optimización",
      description: "Mejora del rendimiento y velocidad de carga de aplicaciones web"
    },
    {
      icon: Globe,
      title: "Web Design",
      description: "Diseño web profesional adaptado a las necesidades de tu negocio"
    }
  ];

  const projects = [
    {
      title: "Hiking & Travel App",
      category: "Mobile App",
      image: "/images/project-hiking-app.png"
    },
    {
      title: "Food Delivery App",
      category: "Mobile App",
      image: "/images/project-food-app.png"
    },
    {
      title: "Smart Home Control",
      category: "Mobile App",
      image: "/images/project-smart-home.png"
    },
    {
      title: "Travel Booking App",
      category: "Web Design",
      image: "/images/project-travel-app.png"
    },
    {
      title: "Real Estate Platform",
      category: "Web Design",
      image: "/images/project-real-estate.png"
    },
    {
      title: "E-Commerce Store",
      category: "Web Design",
      image: "/images/project-hiking-app.png"
    }
  ];

  const filters = ["All", "Mobile App", "Web Design", "Branding"];

  const filteredProjects = activeFilter === "All" 
    ? projects 
    : projects.filter(p => p.category === activeFilter);



  return (
    <div className="min-h-screen bg-background">
      {/* Header/Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="container py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">
            <span className="text-primary">DEV</span>.PORTFOLIO
          </h1>
          <nav className="hidden md:flex gap-8">
            <a href="#home" className="hover:text-primary transition-colors">Home</a>
            <a href="#services" className="hover:text-primary transition-colors">Services</a>
            <a href="#about" className="hover:text-primary transition-colors">About Us</a>
            <a href="#portfolio" className="hover:text-primary transition-colors">Portfolio</a>
            <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
          </nav>
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground neon-glow-hover">
            Hire Me
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 lg:pt-40 lg:pb-32">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="space-y-2">
                <p className="text-muted-foreground text-lg">Hola, soy</p>
                <h1 className="text-5xl lg:text-6xl font-bold">Gabriel Herrera</h1>
                <h2 className="text-3xl lg:text-4xl font-semibold text-primary">
                  UI/UX Designer & Software Developer
                </h2>
              </div>
              
              <p className="text-muted-foreground text-lg leading-relaxed max-w-xl">
                Desarrollador front-end apasionado por crear experiencias digitales excepcionales. 
                Especializado en React, TypeScript y diseño de interfaces modernas.
              </p>

              <div className="flex gap-4">
                <Button 
                  size="icon" 
                  variant="outline" 
                  className="border-primary/50 hover:bg-primary hover:text-primary-foreground"
                  asChild
                >
                  <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                    <Github className="h-5 w-5" />
                  </a>
                </Button>
                <Button 
                  size="icon" 
                  variant="outline" 
                  className="border-primary/50 hover:bg-primary hover:text-primary-foreground"
                  asChild
                >
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                    <Linkedin className="h-5 w-5" />
                  </a>
                </Button>
                <Button 
                  size="icon" 
                  variant="outline" 
                  className="border-primary/50 hover:bg-primary hover:text-primary-foreground"
                  asChild
                >
                  <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                    <Twitter className="h-5 w-5" />
                  </a>
                </Button>
                <Button 
                  size="icon" 
                  variant="outline" 
                  className="border-primary/50 hover:bg-primary hover:text-primary-foreground"
                  asChild
                >
                  <a href="mailto:dev@ejemplo.com">
                    <Mail className="h-5 w-5" />
                  </a>
                </Button>
              </div>

              <div className="flex gap-8 pt-4">
                {stats.map((stat, index) => (
                  <div key={index}>
                    <p className="text-3xl font-bold text-primary">{stat.value}</p>
                    <p className="text-muted-foreground text-sm">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-center lg:justify-end">
              <div className="relative">
                <div className="w-80 h-80 rounded-full overflow-hidden border-4 border-primary neon-glow">
                  <img 
                    src="/images/profile-photo.jpg" 
                    alt="Gabriel Herrera" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 lg:py-32 bg-card/50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">Services</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Ofrezco una amplia gama de servicios de desarrollo web y diseño para ayudarte a alcanzar tus objetivos digitales.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <Card 
                key={index}
                className="bg-card border-border p-8 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20"
              >
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                  <service.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{service.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section id="about" className="py-20 lg:py-32">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="w-full max-w-md mx-auto">
                <img 
                  src="/images/profile-photo.jpg" 
                  alt="About me" 
                  className="w-full rounded-2xl border-2 border-primary/30"
                />
              </div>
            </div>

            <div className="space-y-6">
              <h2 className="text-4xl lg:text-5xl font-bold">About Me</h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Soy un desarrollador front-end con más de 5 años de experiencia en la creación de aplicaciones web y móviles modernas. Mi pasión es transformar ideas complejas en interfaces simples e intuitivas que los usuarios adoran.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Trabajo con tecnologías como React, TypeScript, Next.js, Tailwind CSS y muchas más. Me especializo en crear experiencias de usuario excepcionales que combinan diseño atractivo con funcionalidad robusta.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Cuando no estoy programando, me gusta mantenerme actualizado con las últimas tendencias en desarrollo web, contribuir a proyectos de código abierto y compartir conocimientos con la comunidad.
              </p>
              <Button 
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground neon-glow-hover"
              >
                <Download className="mr-2 h-5 w-5" />
                Download CV
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 lg:py-32 bg-card/50">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">Portfolio</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
              Explora algunos de mis proyectos más recientes y destacados.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              {filters.map((filter) => (
                <Button
                  key={filter}
                  variant={activeFilter === filter ? "default" : "outline"}
                  className={activeFilter === filter 
                    ? "bg-primary hover:bg-primary/90 text-primary-foreground" 
                    : "border-primary/50 hover:bg-primary/10"
                  }
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </Button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <Card 
                key={index}
                className="bg-card border-border overflow-hidden hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 group"
              >
                <div className="aspect-[4/3] overflow-hidden bg-secondary">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <p className="text-primary text-sm font-medium mb-2">{project.category}</p>
                  <h3 className="text-xl font-semibold">{project.title}</h3>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 lg:py-32">
        <div className="container">
          <div className="max-w-2xl mx-auto">
            <style>{`
              @keyframes neon-border-rotate {
                0% {
                  background: linear-gradient(90deg, #FF10F0 0%, transparent 50%, transparent 100%);
                  background-position: 0% center;
                }
                25% {
                  background: linear-gradient(180deg, #FF10F0 0%, transparent 50%, transparent 100%);
                  background-position: 0% center;
                }
                50% {
                  background: linear-gradient(270deg, #FF10F0 0%, transparent 50%, transparent 100%);
                  background-position: 0% center;
                }
                75% {
                  background: linear-gradient(0deg, #FF10F0 0%, transparent 50%, transparent 100%);
                  background-position: 0% center;
                }
                100% {
                  background: linear-gradient(90deg, #FF10F0 0%, transparent 50%, transparent 100%);
                  background-position: 0% center;
                }
              }
              
              .contact-card-glow {
                position: relative;
                background: linear-gradient(#1a1a1a, #1a1a1a) padding-box,
                            linear-gradient(90deg, transparent, #FF10F0, transparent) border-box;
                border: 2px solid transparent;
                transition: all 0.3s ease;
              }
              
              .contact-card-glow:hover {
                animation: neon-border-rotate 3s linear infinite;
                box-shadow: 0 0 20px rgba(255, 16, 240, 0.5),
                            inset 0 0 20px rgba(255, 16, 240, 0.1);
              }
              
              .contact-card-glow:hover::before {
                content: '';
                position: absolute;
                top: -2px;
                left: -2px;
                right: -2px;
                bottom: -2px;
                background: conic-gradient(from 0deg, #FF10F0, transparent);
                border-radius: inherit;
                opacity: 0.5;
                animation: neon-border-rotate 3s linear infinite;
                z-index: -1;
              }
            `}</style>
            
            <div className="contact-card-glow rounded-lg p-12 bg-card border-2 border-primary/20 hover:border-primary/40 transition-all duration-300">
              <div className="flex flex-col items-center justify-center space-y-8">
                <h2 className="text-4xl lg:text-5xl font-bold text-center">Contactame</h2>
                
                <div className="flex gap-8">
                  <Button 
                    size="icon"
                    className="w-16 h-16 rounded-full bg-primary/10 hover:bg-primary hover:text-primary-foreground border-2 border-primary/50 hover:border-primary transition-all duration-300 neon-glow-hover"
                    asChild
                  >
                    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                      <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1 1 12.324 0 6.162 6.162 0 0 1-12.324 0zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm4.965-10.322a1.44 1.44 0 1 1 2.881.001 1.44 1.44 0 0 1-2.881-.001z"/>
                      </svg>
                    </a>
                  </Button>
                  
                  <Button 
                    size="icon"
                    className="w-16 h-16 rounded-full bg-primary/10 hover:bg-primary hover:text-primary-foreground border-2 border-primary/50 hover:border-primary transition-all duration-300 neon-glow-hover"
                    asChild
                  >
                    <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                      <Github className="w-8 h-8" />
                    </a>
                  </Button>
                  
                  <Button 
                    size="icon"
                    className="w-16 h-16 rounded-full bg-primary/10 hover:bg-primary hover:text-primary-foreground border-2 border-primary/50 hover:border-primary transition-all duration-300 neon-glow-hover"
                    asChild
                  >
                    <a href="https://telegram.me" target="_blank" rel="noopener noreferrer">
                      <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.16.16-.295.295-.605.295-.042 0-.084 0-.126-.01l.214-3.03 5.514-4.98c.24-.216-.054-.336-.373-.12L6.8 13.65l-2.992-.924c-.648-.204-.66-.648.136-.96l11.708-4.514c.54-.216 1.012.132.84.996z"/>
                      </svg>
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-muted-foreground">© 2026 Gabriel Herrera. All rights reserved.</p>
            <div className="flex gap-4">
              <Button 
                size="icon" 
                variant="ghost" 
                className="hover:text-primary"
                asChild
              >
                <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                  <Github className="h-5 w-5" />
                </a>
              </Button>
              <Button 
                size="icon" 
                variant="ghost" 
                className="hover:text-primary"
                asChild
              >
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                  <Linkedin className="h-5 w-5" />
                </a>
              </Button>
              <Button 
                size="icon" 
                variant="ghost" 
                className="hover:text-primary"
                asChild
              >
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                  <Twitter className="h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
