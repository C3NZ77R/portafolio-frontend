/*
 * Dark Portfolio Design with Neon Pink Theme
 * - Dark background (#0a0a0a)
 * - Neon pink primary color (#FF10F0)
 * - Modern card-based layout
 * - Smooth animations and hover effects
 */

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { 
  Code2, 
  Palette, 
  Layers,
  Zap,
  Globe,
  Download
} from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [language, setLanguage] = useState("es");

  const translations = {
    es: {
      hello: "Hola, soy",
      title: "Diseñador UI/UX & Desarrollador",
      description: "Desarrollador front-end especializado en crear experiencias digitales modernas con React y TypeScript.",
      experience: "Experiencia",
      projects: "Proyectos",
      clients: "Clientes",
      services: "Servicios",
      servicesDesc: "Ofrezco servicios de desarrollo web y diseño para alcanzar tus objetivos digitales.",
      webDev: "Desarrollo Web",
      webDevDesc: "Sitios web modernos y responsivos",
      uiux: "UI/UX Design",
      uiuxDesc: "Interfaces intuitivas y experiencias excepcionales",
      frontend: "Frontend Development",
      frontendDesc: "Interfaces interactivas con React, Vue y Angular",
      optimization: "Optimización",
      optimizationDesc: "Mejora de rendimiento y velocidad",
      webDesign: "Web Design",
      webDesignDesc: "Diseño web profesional y adaptado",
      aboutMe: "Sobre Mí",
      aboutDesc: "Soy un desarrollador front-end con 5+ años de experiencia creando aplicaciones web y móviles modernas. Mi pasión es transformar ideas complejas en interfaces simples e intuitivas. Trabajo con React, TypeScript, Next.js y Tailwind CSS.",
      downloadCV: "Descargar CV",
      portfolio: "Portafolio",
      portfolioDesc: "Explora mis proyectos recientes y destacados.",
      all: "Todos",
      mobileApp: "App Móvil",
      webDesignFilter: "Web Design",
      branding: "Branding",
      contact: "Contactame",
      copyright: "© 2026 Camilo Rios. Todos los derechos reservados."
    },
    en: {
      hello: "Hello, I'm",
      title: "UI/UX Designer & Developer",
      description: "Front-end developer specialized in creating modern digital experiences with React and TypeScript.",
      experience: "Experience",
      projects: "Projects",
      clients: "Clients",
      services: "Services",
      servicesDesc: "I offer web development and design services to achieve your digital goals.",
      webDev: "Web Development",
      webDevDesc: "Modern and responsive websites",
      uiux: "UI/UX Design",
      uiuxDesc: "Intuitive interfaces and exceptional experiences",
      frontend: "Frontend Development",
      frontendDesc: "Interactive interfaces with React, Vue and Angular",
      optimization: "Optimization",
      optimizationDesc: "Performance and speed improvement",
      webDesign: "Web Design",
      webDesignDesc: "Professional and tailored web design",
      aboutMe: "About Me",
      aboutDesc: "I'm a front-end developer with 5+ years of experience creating modern web and mobile applications. My passion is transforming complex ideas into simple and intuitive interfaces. I work with React, TypeScript, Next.js and Tailwind CSS.",
      downloadCV: "Download CV",
      portfolio: "Portfolio",
      portfolioDesc: "Explore my recent and featured projects.",
      all: "All",
      mobileApp: "Mobile App",
      webDesignFilter: "Web Design",
      branding: "Branding",
      contact: "Contact Me",
      copyright: "© 2026 Camilo Rios. All rights reserved."
    }
  };

  const t = translations[language as keyof typeof translations];

  const stats = [
    { label: t.experience, value: "5+" },
    { label: t.projects, value: "50+" },
    { label: t.clients, value: "30+" }
  ];

  const services = [
    {
      icon: Code2,
      title: t.webDev,
      description: t.webDevDesc
    },
    {
      icon: Palette,
      title: t.uiux,
      description: t.uiuxDesc
    },
    {
      icon: Layers,
      title: t.frontend,
      description: t.frontendDesc
    },
    {
      icon: Zap,
      title: t.optimization,
      description: t.optimizationDesc
    },
    {
      icon: Globe,
      title: t.webDesign,
      description: t.webDesignDesc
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

  const filters = [t.all, t.mobileApp, t.webDesignFilter, t.branding];

  const filteredProjects = activeFilter === t.all
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  return (
    <div className="min-h-screen bg-background">
      {/* Header/Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="container py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">
            <span className="text-white">camilo</span><span className="text-primary">.psd</span>
          </h1>
          
          <nav className="hidden md:flex items-center gap-8">
            <a href="#home" className="text-foreground hover:text-primary transition">Home</a>
            <a href="#services" className="text-foreground hover:text-primary transition">{t.services}</a>
            <a href="#about" className="text-foreground hover:text-primary transition">{t.aboutMe}</a>
            <a href="#portfolio" className="text-foreground hover:text-primary transition">{t.portfolio}</a>
            <a href="#contact" className="text-foreground hover:text-primary transition">{t.contact}</a>
            
            {/* Language Selector */}
            <div className="flex gap-2 ml-4">
              <Button
                size="sm"
                variant={language === "es" ? "default" : "outline"}
                onClick={() => setLanguage("es")}
                className="w-10"
              >
                ES
              </Button>
              <Button
                size="sm"
                variant={language === "en" ? "default" : "outline"}
                onClick={() => setLanguage("en")}
                className="w-10"
              >
                EN
              </Button>
            </div>
          </nav>

          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground neon-glow-hover">
            Hire Me
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 lg:pt-40 lg:pb-32">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-muted-foreground mb-4">{t.hello}</p>
              <h2 className="text-5xl lg:text-6xl font-bold mb-4">Camilo Rios</h2>
              <h3 className="text-3xl lg:text-4xl font-bold text-primary mb-6">{t.title}</h3>
              <p className="text-muted-foreground text-lg mb-8 max-w-lg">
                {t.description}
              </p>

              <div className="flex gap-4 mb-12">
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground neon-glow-hover">
                  {t.downloadCV}
                </Button>
              </div>

              <div className="flex gap-8">
                {stats.map((stat, i) => (
                  <div key={i}>
                    <p className="text-3xl font-bold text-primary">{stat.value}</p>
                    <p className="text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-center">
              <div className="w-80 h-80 rounded-full border-4 border-primary overflow-hidden shadow-2xl neon-glow">
                <img 
                  src="/images/profile.jpg" 
                  alt="Camilo Rios" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 lg:py-32 bg-card/50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">{t.services}</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              {t.servicesDesc}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => {
              const Icon = service.icon;
              return (
                <Card key={i} className="bg-card border-border p-6 hover:border-primary/50 transition group cursor-pointer">
                  <Icon className="w-12 h-12 text-primary mb-4 group-hover:scale-110 transition" />
                  <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                  <p className="text-muted-foreground text-sm">{service.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 lg:py-32">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="/images/profile.jpg" 
                alt="Camilo Rios" 
                className="rounded-lg w-full"
              />
            </div>
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold mb-6">{t.aboutMe}</h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                {t.aboutDesc}
              </p>
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground neon-glow-hover">
                {t.downloadCV}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 lg:py-32 bg-card/50">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">{t.portfolio}</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              {t.portfolioDesc}
            </p>
          </div>

          <div className="flex justify-center gap-4 mb-12 flex-wrap">
            {filters.map((filter) => (
              <Button
                key={filter}
                variant={activeFilter === filter ? "default" : "outline"}
                onClick={() => setActiveFilter(filter)}
                className={activeFilter === filter ? "bg-primary hover:bg-primary/90 text-primary-foreground" : ""}
              >
                {filter}
              </Button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, i) => (
              <Card key={i} className="bg-card border-border overflow-hidden hover:border-primary/50 transition group cursor-pointer">
                <div className="aspect-video overflow-hidden bg-secondary">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                  />
                </div>
                <div className="p-6">
                  <p className="text-primary text-sm font-semibold mb-2">{project.category}</p>
                  <h3 className="text-xl font-bold">{project.title}</h3>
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
              @keyframes neon-rotate {
                0% {
                  background-position: 0% center;
                }
                100% {
                  background-position: 360deg center;
                }
              }
              
              .contact-card-glow {
                position: relative;
                padding: 2px;
              }
              
              .contact-card-glow::before {
                content: '';
                position: absolute;
                inset: 0;
                border-radius: 0.5rem;
                padding: 2px;
                background: conic-gradient(from 0deg, #FF10F0, #FF69B4, #FF10F0);
                -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
                -webkit-mask-composite: xor;
                mask-composite: exclude;
                opacity: 0;
                transition: opacity 0.3s ease;
              }
              
              .contact-card-glow:hover::before {
                opacity: 1;
                animation: neon-rotate 3s linear infinite;
              }
              
              .contact-card-inner {
                position: relative;
                background: #1a1a1a;
                border-radius: 0.5rem;
                padding: 3rem;
              }
            `}</style>
            
            <div className="contact-card-glow rounded-lg">
              <div className="contact-card-inner">
              <div className="flex flex-col items-center justify-center space-y-8">
                <h2 className="text-4xl lg:text-5xl font-bold text-center">{t.contact}</h2>
                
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
                      <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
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
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container">
          <div className="flex justify-center items-center">
            <p className="text-muted-foreground">{t.copyright}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
