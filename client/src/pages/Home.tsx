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
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Mensaje enviado correctamente");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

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
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">Contact Me</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              ¿Tienes un proyecto en mente? No dudes en contactarme. Estoy disponible para nuevas oportunidades.
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            <Card className="bg-card border-border p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Nombre</label>
                    <Input 
                      placeholder="Tu nombre"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      required
                      className="bg-secondary border-border"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Email</label>
                    <Input 
                      type="email"
                      placeholder="tu@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      required
                      className="bg-secondary border-border"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Asunto</label>
                  <Input 
                    placeholder="Asunto del mensaje"
                    value={formData.subject}
                    onChange={(e) => setFormData({...formData, subject: e.target.value})}
                    required
                    className="bg-secondary border-border"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Mensaje</label>
                  <Textarea 
                    placeholder="Escribe tu mensaje aquí..."
                    rows={6}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    required
                    className="bg-secondary border-border resize-none"
                  />
                </div>
                <Button 
                  type="submit"
                  size="lg"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground neon-glow-hover"
                >
                  <Send className="mr-2 h-5 w-5" />
                  Send Message
                </Button>
              </form>
            </Card>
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
