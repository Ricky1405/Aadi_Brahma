/* eslint-disable no-unused-vars */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Menu, X, Phone, Mail, MapPin, ArrowRight, CheckCircle, 
  Construction, Home, Building2, Layout, Ruler, Award, 
  Users, Calendar, ChevronRight,
  Building, HardHat, Hammer, ShieldCheck, ExternalLink
} from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring, useInView } from 'framer-motion';

// --- Theme Constants ---
const COLORS = {
  navy: '#0B2A3A',
  gold: '#C9A14A',
  goldDark: '#A6843A',
  lightGray: '#F3F4F6',
  textLight: '#D1D5DB',
  white: '#FFFFFF'
};

// --- Animation Variants ---
const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

// --- Custom Components ---

const SectionHeading = ({ title, subtitle, light = false }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div ref={ref} className="mb-20 text-center relative">
      <motion.div
        initial={{ opacity: 0, letterSpacing: "0.1em" }}
        animate={isInView ? { opacity: 1, letterSpacing: "0.4em" } : {}}
        transition={{ duration: 1 }}
        className={`text-xs font-bold uppercase mb-4 ${light ? 'text-gray-400' : 'text-[#C9A14A]'}`}
      >
        {subtitle}
      </motion.div>
      <div className="overflow-hidden">
        <motion.h2
          initial={{ y: "100%" }}
          animate={isInView ? { y: 0 } : {}}
          transition={{ duration: 0.8, ease: "circOut" }}
          className={`text-4xl md:text-6xl font-serif font-bold ${light ? 'text-white' : 'text-[#0B2A3A]'}`}
        >
          {title}
        </motion.h2>
      </div>
      <motion.div 
        initial={{ width: 0 }}
        animate={isInView ? { width: 120 } : {}}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="h-1.5 bg-[#C9A14A] mx-auto mt-6"
      />
    </div>
  );
};

const AnimatedCounter = ({ value, label, suffix = "+" }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const end = parseInt(value);
    const duration = 2000;
    const increment = end / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [value, isInView]);

  return (
    <motion.div 
      ref={ref}
      whileHover={{ y: -5 }}
      className="text-center p-10 border border-gray-100 hover:border-[#C9A14A]/30 transition-all rounded-2xl bg-white shadow-sm hover:shadow-xl group"
    >
      <div className="text-5xl md:text-6xl font-serif font-bold text-[#0B2A3A] mb-2 group-hover:text-[#C9A14A] transition-colors">
        {count}{suffix}
      </div>
      <div className="text-gray-400 font-bold uppercase tracking-[0.2em] text-[10px]">{label}</div>
    </motion.div>
  );
};

const ServiceCard = ({ icon: Icon, title, desc }) => (
  <motion.div 
    variants={fadeInUp}
    whileHover={{ y: -15 }}
    className="group relative p-10 bg-white rounded-2xl shadow-lg border-t-4 border-transparent hover:border-[#C9A14A] transition-all duration-500 h-full overflow-hidden"
  >
    <div className="absolute -right-10 -top-10 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity duration-500">
      <Icon size={180} />
    </div>
    <div className="w-14 h-14 bg-[#0B2A3A] text-[#C9A14A] rounded-xl flex items-center justify-center mb-8 group-hover:rotate-[360deg] transition-transform duration-700">
      <Icon size={28} />
    </div>
    <h3 className="text-2xl font-serif font-bold text-[#0B2A3A] mb-4">{title}</h3>
    <p className="text-gray-500 leading-relaxed text-sm mb-8">{desc}</p>
    <motion.button className="flex items-center gap-2 text-[#C9A14A] font-bold text-xs tracking-widest uppercase">
      Details <ArrowRight size={14} />
    </motion.button>
  </motion.div>
);

// --- Main App Component ---

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  const { scrollYProgress } = useScroll();
  const smoothY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  
  // Adjusted transforms to be more stable
  const heroOpacity = useTransform(smoothY, [0, 0.2], [1, 0]);
  const heroScale = useTransform(smoothY, [0, 0.2], [1, 1.05]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Projects', href: '#projects' },
    { name: 'Leadership', href: '#founders' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 overflow-x-hidden selection:bg-[#C9A14A] selection:text-[#0B2A3A]">
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700;900&family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@700;900&display=swap');
          .font-serif { font-family: 'Cinzel', serif; }
          .font-heading { font-family: 'Playfair Display', serif; }
          .font-sans { font-family: 'Inter', sans-serif; }
          html { scroll-behavior: smooth; }
        `}
      </style>

      {/* Navbar */}
      <nav className={`fixed w-full z-[99] transition-all duration-700 ${scrolled ? 'bg-[#0B2A3A]/95 py-4 shadow-2xl' : 'bg-transparent py-8'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center text-white">
          <div className="flex items-center gap-3">
             <div className="w-12 h-12 bg-[#C9A14A] rounded-lg flex items-center justify-center font-serif text-[#0B2A3A] font-black text-2xl">A</div>
             <div className="flex flex-col">
               <span className="font-serif font-bold text-xl tracking-tighter">AADI BRAHMA</span>
               <span className="text-[9px] tracking-[0.4em] text-[#C9A14A] font-bold">CONSTRUCTION</span>
             </div>
          </div>
          <div className="hidden md:flex gap-10 items-center">
            {navItems.map((item) => (
              <a key={item.name} href={item.href} className="text-[11px] font-bold tracking-[0.2em] uppercase hover:text-[#C9A14A] transition-colors">
                {item.name}
              </a>
            ))}
          </div>
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden bg-[#0B2A3A]">
        <motion.div style={{ scale: heroScale, opacity: heroOpacity }} className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1503387762-592dee58c460?auto=format&fit=crop&q=80&w=2000" className="w-full h-full object-cover opacity-40" alt="Architecture" />
        </motion.div>

        <div className="relative z-10 text-center px-6 max-w-5xl">
          <div className="inline-flex items-center gap-3 px-6 py-2 border border-[#C9A14A]/30 bg-[#0B2A3A]/40 text-[#C9A14A] rounded-full text-[10px] font-bold tracking-[0.4em] mb-10 uppercase">
            <ShieldCheck size={14} /> ISO 9001:2015 Certified
          </div>
          <h1 className="text-6xl md:text-[100px] font-serif font-black text-white leading-[0.9] mb-8">
            ENGINEERING <br /> <span className="text-[#C9A14A]">LEGACIES</span>
          </h1>
          <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto font-light mb-12">
            Redefining the skyline of Bengaluru with precision structural works and luxury villas.
          </p>
          <div className="flex flex-col sm:row justify-center gap-8 items-center">
            <button className="bg-[#C9A14A] text-[#0B2A3A] px-12 py-5 rounded-full font-black tracking-[0.2em] text-xs uppercase shadow-2xl">
              Start a Project
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionHeading subtitle="Who we are" title="About Aadi Brahma" />
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div className="space-y-6 text-gray-600 leading-relaxed">
              <p>
                We are a Bengaluru-based construction team focused on structural quality, disciplined timelines, and
                long-term reliability across residential and industrial builds.
              </p>
              <p>
                From planning and execution to handover, our process is built around transparency, safety, and strong
                site coordination.
              </p>
              <div className="grid sm:grid-cols-2 gap-6 pt-6">
                <div className="p-6 rounded-2xl border border-gray-100 shadow-sm">
                  <div className="flex items-center gap-3 text-[#0B2A3A] font-bold">
                    <CheckCircle className="text-[#C9A14A]" size={18} />
                    Quality-first delivery
                  </div>
                  <div className="text-xs text-gray-500 mt-2">Materials, workmanship, and finishing standards.</div>
                </div>
                <div className="p-6 rounded-2xl border border-gray-100 shadow-sm">
                  <div className="flex items-center gap-3 text-[#0B2A3A] font-bold">
                    <CheckCircle className="text-[#C9A14A]" size={18} />
                    Site safety culture
                  </div>
                  <div className="text-xs text-gray-500 mt-2">Clear supervision and safety practices on site.</div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl overflow-hidden shadow-xl border border-gray-100">
              <img
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1600"
                alt="Construction site"
                className="w-full h-[420px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 px-6 bg-[#0B2A3A]">
        <div className="max-w-7xl mx-auto">
          <SectionHeading subtitle="Expertise" title="Our Craftsmanship" light={true} />
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-3 gap-8">
            <ServiceCard icon={Building} title="Industrial Hubs" desc="High-performance manufacturing units built for durability." />
            <ServiceCard icon={Home} title="Luxury Villas" desc="Bespoke private residences with ultimate structural comfort." />
            <ServiceCard icon={Building2} title="Skyline Apartments" desc="High-rise residential complexes defining urban living." />
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionHeading subtitle="Work" title="Selected Projects" />
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Industrial Facility',
                desc: 'Durable structural works with optimized site flow.',
                img: 'https://images.unsplash.com/photo-1590650046871-92c887180603?auto=format&fit=crop&q=80&w=1200',
              },
              {
                title: 'Luxury Villa',
                desc: 'Premium finishes with engineered comfort.',
                img: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&q=80&w=1200',
              },
              {
                title: 'Apartment Block',
                desc: 'Efficient layouts and high-quality execution.',
                img: 'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?auto=format&fit=crop&q=80&w=1200',
              },
            ].map((p) => (
              <motion.div
                key={p.title}
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="rounded-2xl overflow-hidden border border-gray-100 shadow-lg bg-white"
              >
                <div className="h-52 overflow-hidden">
                  <img src={p.img} alt={p.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-8">
                  <div className="text-[#0B2A3A] font-serif font-bold text-2xl">{p.title}</div>
                  <div className="text-gray-500 text-sm mt-2">{p.desc}</div>
                  <button className="mt-6 inline-flex items-center gap-2 text-[#C9A14A] font-bold text-xs tracking-widest uppercase">
                    View details <ChevronRight size={14} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Counters */}
      <section className="py-24 bg-[#F3F4F6] px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8">
          <AnimatedCounter value="15" label="Years Excellence" />
          <AnimatedCounter value="120" label="Projects Delivered" />
          <AnimatedCounter value="45" label="Active Sites" />
          <AnimatedCounter value="100" label="Happy Families" suffix="%" />
        </div>
      </section>

      {/* Leadership Section */}
      <section id="founders" className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionHeading subtitle="People" title="Project Leadership" />
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                name: 'Project Lead',
                role: 'Execution & Quality',
                desc: 'On-site planning, supervision, and quality control from start to handover.',
              },
              {
                name: 'Operations Lead',
                role: 'Timelines & Coordination',
                desc: 'Vendor coordination, scheduling, and smooth communication across stakeholders.',
              },
            ].map((m) => (
              <div key={m.role} className="p-10 rounded-2xl border border-gray-100 shadow-sm">
                <div className="flex items-center justify-between gap-6">
                  <div>
                    <div className="text-[#0B2A3A] font-serif font-bold text-2xl">{m.name}</div>
                    <div className="text-xs font-bold tracking-[0.25em] uppercase text-[#C9A14A] mt-2">{m.role}</div>
                  </div>
                  <div className="w-14 h-14 rounded-2xl bg-[#0B2A3A] text-[#C9A14A] flex items-center justify-center">
                    <Users size={22} />
                  </div>
                </div>
                <div className="text-gray-500 text-sm mt-6 leading-relaxed">{m.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6 bg-[#0B2A3A]">
        <div className="max-w-7xl mx-auto">
          <SectionHeading subtitle="Let’s talk" title="Contact" light={true} />
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="p-10 rounded-2xl bg-white/5 border border-white/10 text-white">
              <div className="flex items-center gap-3 font-bold tracking-[0.2em] uppercase text-xs text-[#C9A14A]">
                <Phone size={16} /> Phone
              </div>
              <div className="mt-4 text-lg">+91 9902205159</div>
            </div>
            <div className="p-10 rounded-2xl bg-white/5 border border-white/10 text-white">
              <div className="flex items-center gap-3 font-bold tracking-[0.2em] uppercase text-xs text-[#C9A14A]">
                <Mail size={16} /> Email
              </div>
              <div className="mt-4 text-lg">info@aadibrahma.example</div>
              <div className="mt-2 text-xs text-gray-300">Replace with your real email.</div>
            </div>
            <div className="p-10 rounded-2xl bg-white/5 border border-white/10 text-white">
              <div className="flex items-center gap-3 font-bold tracking-[0.2em] uppercase text-xs text-[#C9A14A]">
                <MapPin size={16} /> Location
              </div>
              <div className="mt-4 text-lg">Bengaluru, Karnataka</div>
            </div>
          </div>
        </div>
      </section>

      {/* Simple Footer */}
      <footer className="bg-[#0B2A3A] text-white py-20 px-6 text-center">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-serif mb-4">AADI BRAHMA CONSTRUCTION</h2>
          <p className="text-gray-400 mb-8">Building Excellence Since 2009.</p>
          <div className="flex justify-center gap-6">
             <Phone size={20} className="text-[#C9A14A]" /> <span>+91 9902205159</span>
          </div>
        </div>
      </footer>
    </div>
  );
}