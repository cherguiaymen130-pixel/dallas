import React, { useState, useEffect } from 'react';
import { Menu as MenuIcon, X } from 'lucide-react';
import { menuData } from '../data/menuData';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = [
    { label: 'Menu', href: '#menu' },
    { label: 'Avis', href: '#avis' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled ? 'glass-nav py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-6 lg:px-12 flex justify-between items-center">
          <a
            href="#"
            className="font-serif text-2xl md:text-3xl font-bold tracking-wider text-primary"
            onClick={handleLinkClick}
          >
            Dalls Restaurant
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm uppercase tracking-[0.2em] hover:text-primary transition-colors text-foreground"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-primary focus:outline-none"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={28} /> : <MenuIcon size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Overlay */}
      <div
        className={`fixed inset-0 bg-background/80 backdrop-blur-sm z-40 transition-opacity duration-300 md:hidden ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={toggleMenu}
      />

      {/* Mobile Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-[80%] max-w-sm bg-card z-50 transform transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:hidden border-l border-primary/20 shadow-2xl flex flex-col justify-center px-10 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <button
          className="absolute top-6 right-6 text-primary"
          onClick={toggleMenu}
        >
          <X size={28} />
        </button>
        <div className="flex flex-col gap-10">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-serif text-3xl text-foreground hover:text-primary transition-colors"
              onClick={handleLinkClick}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </>
  );
}

function Hero() {
  return (
    <section className="relative h-[100dvh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1920&q=80')`,
          transform: 'translateZ(0)' // basic parallax preparation if applied via CSS
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-background/70 backdrop-blur-[2px]"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/40 to-background"></div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto flex flex-col items-center animate-in fade-in slide-in-from-bottom-8 duration-1000 ease-out fill-mode-both">
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tight leading-tight clip-text-gold">
          Dalls Restaurant
        </h1>
        <p className="text-lg md:text-xl lg:text-2xl text-muted-foreground font-light tracking-wide max-w-2xl mx-auto">
          Une immersion culinaire d'exception au cœur d'Alger
        </p>
        <div className="mt-12 h-24 w-[1px] bg-gradient-to-b from-primary/50 to-transparent mx-auto opacity-70 animate-pulse"></div>
      </div>
    </section>
  );
}

function MenuItem({ name, price, description }: { name: string; price: string; description?: string }) {
  return (
    <div className="flex flex-col mb-4 last:mb-0">
      <div className="flex justify-between items-baseline gap-4 w-full">
        <h4 className="font-sans text-sm md:text-base text-foreground font-medium flex-1 text-left relative overflow-hidden">
          <span className="pr-2 bg-card relative z-10">{name}</span>
          <span className="absolute bottom-[0.3em] left-0 w-full border-b border-dotted border-muted-foreground/30 z-0"></span>
        </h4>
        <span className="font-serif text-primary whitespace-nowrap pl-2 bg-card relative z-10 text-base md:text-lg">
          {price}
        </span>
      </div>
      {description && (
        <p className="text-xs text-muted-foreground mt-1 text-left italic">
          {description}
        </p>
      )}
    </div>
  );
}

function MenuSection({ data }: { data: any }) {
  return (
    <div 
      className="menu-card bg-card border-l-[3px] border-t border-r border-b border-primary/20 border-l-primary/60 p-6 md:p-8 rounded-sm"
    >
      <h3 className="font-serif text-2xl md:text-3xl text-primary mb-6 text-center tracking-wide">
        {data.category}
      </h3>
      
      {data.items && data.items.length > 0 && (
        <div className="mb-6 last:mb-0">
          {data.items.map((item: any, i: number) => (
            <MenuItem key={i} {...item} />
          ))}
        </div>
      )}
      
      {data.subcategories && data.subcategories.map((sub: any, i: number) => (
        <div key={i} className="mb-6 last:mb-0">
          <h4 className="text-muted-foreground font-medium text-sm tracking-widest uppercase mb-4 text-center">
            {sub.name}
          </h4>
          {sub.items.map((item: any, j: number) => (
            <MenuItem key={j} {...item} />
          ))}
        </div>
      ))}
    </div>
  );
}

function Menu() {
  return (
    <section id="menu" className="py-24 bg-background px-4 md:px-8">
      <div className="container mx-auto max-w-7xl text-center mb-16">
        <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-4">Notre Carte Complète</h2>
        <div className="h-[1px] w-24 bg-primary mx-auto"></div>
      </div>
      
      <div className="container mx-auto max-w-7xl">
        <div className="masonry-grid">
          {menuData.map((category, index) => (
            <MenuSection key={index} data={category} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-24 bg-card px-4 md:px-8 border-y border-white/5">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-0">
          
          {/* Map Column */}
          <div className="h-[400px] lg:h-auto w-full order-2 lg:order-1 border border-primary/10 rounded-sm overflow-hidden relative group">
            <div className="absolute inset-0 bg-primary/10 pointer-events-none z-10 group-hover:bg-transparent transition-colors duration-500"></div>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d102315.22830846571!2d3.0125434624999997!3d36.75382695!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x128fb2ed4419992f%3A0x7d01859b158652d!2sAlger!5e0!3m2!1sfr!2sdz!4v1700000000000"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'grayscale(100%) invert(90%) contrast(1.2)' }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Dalls Restaurant Location"
              className="absolute inset-0 w-full h-full object-cover"
            ></iframe>
          </div>

          {/* Form Column */}
          <div id="avis" className="order-1 lg:order-2 lg:pl-16 xl:pl-24 flex flex-col justify-center">
            <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-4">Laissez-nous un Avis</h2>
            <p className="text-muted-foreground mb-10">Votre retour est précieux pour améliorer notre service et notre gastronomie.</p>
            
            <form action="https://formspree.io/f/xkoqznpb" method="POST" className="flex flex-col gap-6">
              <div>
                <label htmlFor="name" className="block text-sm uppercase tracking-wider text-muted-foreground mb-2">Nom Complet</label>
                <input
                  type="text"
                  id="name"
                  name="Nom"
                  required
                  className="w-full bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none px-4 py-3 text-foreground transition-all rounded-sm"
                  placeholder="Votre nom..."
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm uppercase tracking-wider text-muted-foreground mb-2">Message</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  className="w-full bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none px-4 py-3 text-foreground transition-all resize-none rounded-sm"
                  placeholder="Partagez votre expérience..."
                ></textarea>
              </div>
              
              <button
                type="submit"
                className="bg-primary text-primary-foreground hover:bg-[#D4AF37] transition-colors py-4 px-8 font-medium tracking-wider uppercase text-sm mt-4 rounded-sm shadow-md hover:shadow-xl hover:shadow-primary/20"
              >
                Envoyer le message
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-background py-16 px-4 md:px-8 border-t border-primary/10">
      <div className="container mx-auto max-w-7xl flex flex-col items-center text-center gap-6">
        <h2 className="font-serif text-2xl text-primary mb-2">Dalls Restaurant</h2>
        <div className="flex flex-col gap-2 text-muted-foreground font-light text-sm">
          <p>Alger, Algérie</p>
          <p>Ouvert 7j/7 de 08:00 à 00:00</p>
        </div>
        <div className="h-[1px] w-12 bg-border my-4"></div>
        <p className="text-xs text-muted-foreground/50">
          © {new Date().getFullYear()} Dalls Restaurant. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-background selection:bg-primary selection:text-primary-foreground">
      <Navbar />
      <Hero />
      <Menu />
      <Contact />
      <Footer />
    </div>
  );
}
