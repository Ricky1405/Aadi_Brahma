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











const textReveal = {
  hidden: { y: "100%" },
  visible: { 
    y: 0, 
    transition: { duration: 0.8, ease: "easeOut" } 
  }
};

// --- Custom Components ---

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const onMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };
    const onMouseOver = (e) => {
      if (e.target.tagName === 'BUTTON' || e.target.tagName === 'A' || e.target.closest('button')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseover', onMouseOver);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', onMouseOver);
    };
  }, []);

  return (
    <motion.div
      className="hidden lg:block fixed top-0 left-0 w-8 h-8 rounded-full border-2 border-[#C9A14A] pointer-events-none z-[9999] mix-blend-difference"
      animate={{
        x: position.x - 16,
        y: position.y - 16,
        scale: isHovering ? 2.5 : 1,
        backgroundColor: isHovering ? 'rgba(201, 161, 74, 0.2)' : 'rgba(201, 161, 74, 0)'
      }}
      transition={{ type: 'spring', damping: 20, stiffness: 250, mass: 0.5 }}
    />
  );
};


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



  const [showAll, setShowAll] = React.useState(false);
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 overflow-x-hidden selection:bg-[#C9A14A] selection:text-[#0B2A3A]">
      <style>
        {`
          @import url('../src/aadi-pic/ramanamma.jpg');
          
          .font-serif { font-family: 'Cinzel', serif; }
          .font-heading { font-family: 'Playfair Display', serif; }
          .font-sans { font-family: 'Inter', sans-serif; }
          
          html { scroll-behavior: smooth; }
          
          .custom-scrollbar::-webkit-scrollbar { width: 4px; }
          .custom-scrollbar::-webkit-scrollbar-track { background: #0B2A3A; }
          .custom-scrollbar::-webkit-scrollbar-thumb { background: #C9A14A; }
          
          .hero-gradient {
            background: linear-gradient(to bottom, rgba(11, 42, 58, 0.5) 0%, rgba(11, 42, 58, 0.95) 100%);
          }

          .line-reveal {
            position: relative;
            overflow: hidden;
          }

          .magnetic-btn {
            transition: transform 0.3s cubic-bezier(0.23, 1, 0.32, 1);
          }
          
          .perspective-1000 { perspective: 1000px; }
        `}
      </style>

      {/* Navbar */}
            <nav 
        className={`fixed w-full z-[99] transition-all duration-700 ${
          scrolled ? 'bg-[#0B2A3A]/95 backdrop-blur-md py-4 shadow-2xl translate-y-0' : 'bg-transparent py-8'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <div className="relative group">
              <div className="w-12 h-12 bg-[#C9A14A] rounded-lg flex items-center justify-center group-hover:rotate-12 transition-transform duration-500 overflow-hidden">
              <img 
                src="../src/aadi-pic/logo1.jpg" 
                alt="Logo" 
                className="w-full h-full object-cover" 
                />
              </div>
              <div className="absolute -inset-1 bg-[#C9A14A] rounded-lg blur opacity-20 group-hover:opacity-40 transition-opacity"></div>
            </div>
            <div className="flex flex-col">
              <span className="font-serif font-bold text-xl tracking-tighter text-white">
                AADI BRAHMA
              </span>
              <span className="text-[9px] tracking-[0.4em] text-[#C9A14A] font-bold">CONSTRUCTION</span>
            </div>
          </motion.div>

          {/* Desktop Nav */}
          <div className="hidden md:flex gap-10 items-center">
            {navItems.map((item, idx) => (
              <motion.a 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                key={item.name} 
                href={item.href}
                className="text-white text-[11px] font-bold tracking-[0.2em] uppercase hover:text-[#C9A14A] transition-colors relative group"
              >
                {item.name}
                <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-[#C9A14A] transition-all duration-300 group-hover:w-full" />
              </motion.a>
            ))}
            <motion.button 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#C9A14A] text-[#0B2A3A] px-8 py-3 rounded-full font-black text-[10px] tracking-[0.2em] shadow-xl hover:shadow-[#C9A14A]/20 transition-all uppercase"
            >
              Get Quote
            </motion.button>
          </div>

          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-0 z-[100] md:hidden bg-[#0B2A3A] flex flex-col justify-center items-center gap-8"
            >
              <button className="absolute top-8 right-8 text-[#C9A14A]" onClick={() => setIsMenuOpen(false)}>
                <X size={40} />
              </button>
              {navItems.map((item) => (
                <a 
                  key={item.name} 
                  href={item.href} 
                  className="text-white text-3xl font-serif font-bold hover:text-[#C9A14A]"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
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
            <a 
  href="https://wa.me/919902205159"
  target="_blank"
  rel="noopener noreferrer"
>
  <button className="bg-[#C9A14A] text-[#0B2A3A] px-12 py-5 rounded-full font-black tracking-[0.2em] text-xs uppercase shadow-2xl">
    Start a Project
  </button>
</a>
          </div>
        </div>
      </section>




{/* Projects Section */}
<section id="projects" className="py-32 bg-white px-6 overflow-hidden">
  <div className="max-w-7xl mx-auto mb-20 flex flex-col md:flex-row justify-between items-end gap-10">
    <div className="max-w-xl">
      <h4 className="text-[#C9A14A] font-bold tracking-[0.4em] uppercase text-xs mb-4">Portfolio</h4>
      <h2 className="text-5xl md:text-6xl font-serif font-bold text-[#0B2A3A]">Our Iconic Work</h2>
    </div>
    <div className="flex gap-4">
      {["All", "Industrial", "Villa", "Apartment"].map((tab) => (
        <button key={tab} className={`px-6 py-2 rounded-full text-[10px] font-bold tracking-widest uppercase transition-all ${tab === 'All' ? 'bg-[#0B2A3A] text-white' : 'border border-gray-100 text-gray-400 hover:border-[#C9A14A]'}`}>
          {tab}
        </button>
      ))}
    </div>
  </div>

  <div className="max-w-7xl mx-auto">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {[
        { t: "M/s Stac Mouldtech Pvt Ltd, Kunigal Industrial Building", c: "Industrial", i: "../src/aadi-pic/stacMouldtech.png" },
        { t: "M/s CIM Tools Pvt Ltd, Bangalore proposed Industrial Building", c: "Industrial", i: "../src/aadi-pic/cimtools.jpg" },
        { t: "M/s Spacenex aero pvt ltd, Bangalore Industrial Building", c: "Industrial", i: "../src/aadi-pic/spacenex.jpg" },
        { t: "LCA pvt ltd, Bangalore Industrial Building", c: "Industrial", i: "../src/aadi-pic/lca pvt.jpg" },
        { t: "Scalexuss Pvt Ltd, Proposed Industrial Building", c: "Industrial", i: "../src/aadi-pic/scalexuss.jpg" },
        { t: "Zenith Precision Pvt Ltd, Bangalore", c: "Industrial", i: "../src/aadi-pic/zenith.jpg" },
        { t: "Mr.Shivaraj", c: "Residential", i: "../src/aadi-pic/shivaraj.jpg" },
        { t: "Mr.Sundermoorthy", c: "Residential", i: "../src/aadi-pic/sundermoorthy.jpg" },
        { t: "Mrs RAMANAMMA", c: "Residential", i: "../src/aadi-pic/ramanamma.jpg" },
        { t: "Mr Deshpande ", c: "Residential", i: "../src/aadi-pic/deshpande.jpg" },
        { t: "Luxury Villas Project", c: "Luxury Villas", i: "../src/aadi-pic/villa1.jpg" },
        { t: "Modern Estate", c: "Luxury Villas", i: "../src/aadi-pic/villa2.jpg" }
      ]
      .slice(0, showAll ? undefined : 3) // This handles the "Top 3" logic
      .map((p, idx) => (
        <div 
          key={idx}
          className="group relative h-[500px] rounded-3xl overflow-hidden cursor-pointer transition-all duration-500 hover:-translate-y-2"
        >
          <img src={p.i} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt={p.t} />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B2A3A] via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
          <div className="absolute bottom-10 left-10 right-10 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
            <p className="text-[#C9A14A] font-bold text-[9px] tracking-[0.4em] uppercase mb-2">{p.c}</p>
            <h3 className="text-2xl font-serif font-black text-white">{p.t}</h3>
            <div className="mt-6 flex items-center gap-2 text-white/40 text-[10px] font-bold tracking-[0.2em] uppercase group-hover:text-[#C9A14A] transition-colors">
              View Project <ExternalLink size={14} />
            </div>
          </div>
        </div>
      ))}
    </div>

    {/* View More Button */}
    {!showAll && (
      <div className="mt-16 flex justify-center">
        <button 
          onClick={() => setShowAll(true)}
          className="px-10 py-4 bg-[#0B2A3A] text-white text-[10px] font-bold tracking-[0.3em] uppercase rounded-full hover:bg-[#C9A14A] transition-colors duration-300 shadow-xl"
        >
          View More Projects
        </button>
      </div>
    )}
  </div>
</section>         


      {/* About Section */}
      <section id="about" className="py-32 px-6 bg-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <motion.img 
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 1.5 }}
                src="../src/aadi-pic/deshpande.jpg" 
                className="w-full h-full object-cover"
                alt="Construction"
              />
            </div>
            <motion.div 
              initial={{ scale: 0, rotate: -20 }}
              whileInView={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", delay: 0.5 }}
              className="absolute -bottom-10 -right-10 bg-[#0B2A3A] p-12 rounded-3xl shadow-2xl z-20 border-b-8 border-[#C9A14A]"
            >
              <div className="text-6xl font-serif font-black text-[#C9A14A]">15+</div>
              <div className="text-xs font-bold text-white tracking-[0.3em] uppercase mt-2">Years of Excellence</div>
            </motion.div>
            {/* Background Grid */}
            <div className="absolute -top-10 -left-10 w-full h-full border-2 border-gray-100 rounded-3xl -z-10" />
          </motion.div>

          <div className="space-y-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h4 className="text-[#C9A14A] font-bold tracking-[0.4em] uppercase text-xs mb-4">Our Foundation</h4>
              <h2 className="text-5xl md:text-6xl font-serif font-bold text-[#0B2A3A] leading-tight mb-8">
                Building Tomorrow, <br />Today.
              </h2>
              <p className="text-gray-500 text-lg leading-relaxed mb-8">
                Aadi Brahma Construction stands as a paragon of structural integrity and architectural beauty. Founded on the principles of trust and engineering precision, we have delivered iconic living and workspace environments for over 15 years.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {[
                  { icon: HardHat, title: "Skilled Force", desc: "Elite engineers and craftsmen." },
                  { icon: Ruler, title: "Precision", desc: "Millimeter-perfect structural accuracy." },
                  { icon: Award, title: "Quality", desc: "Only the finest grade materials." },
                  { icon: Calendar, title: "On Time", desc: "Reliable delivery timelines." }
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex gap-4"
                  >
                    <div className="flex-shrink-0 w-10 h-10 bg-[#F3F4F6] rounded-lg flex items-center justify-center text-[#C9A14A]">
                      <item.icon size={20} />
                    </div>
                    <div>
                      <h5 className="font-bold text-[#0B2A3A] text-sm mb-1">{item.title}</h5>
                      <p className="text-xs text-gray-400">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            
            <motion.button 
              whileHover={{ x: 10 }}
              className="bg-[#0B2A3A] text-white px-10 py-5 rounded-full font-bold text-xs tracking-widest uppercase flex items-center gap-4 group"
            >
              Our Full Story <ArrowRight className="group-hover:text-[#C9A14A] transition-colors" />
            </motion.button>
          </div>
        </div>
      </section>


      {/* Counter Section */}
      <section className="py-24 bg-[#F3F4F6] px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8">
          <AnimatedCounter value="15" label="Years Excellence" />
          <AnimatedCounter value="120" label="Projects Delivered" />
          <AnimatedCounter value="45" label="Active Sites" />
          <AnimatedCounter value="100" label="Happy Families" suffix="%" />
        </div>
      </section>


      {/* Why Choose Us - Image Grid */}
      <section className="py-32 bg-white px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1">
             <SectionHeading subtitle="Why Us" title="Engineering The Future" />
             <div className="space-y-6">
                {[
                  { t: "Personalized Approach", d: "We offer tailor-made construction services, ensuring each client’s unique vision is brought to life." },
                  { t: "Team-Oriented Philosophy", d: "Success is built through collaboration, benefiting from collective expertise and shared goals." },
                  { t: "Advanced Management Tools", d: "Leading with state-of-the-art, computer-based project management for unmatched accuracy." },
                  { t: "Commitment to Quality", d: "Sustained growth and satisfied clients are a testament to our unwavering high standards." }
                ].map((feat, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.2 }}
                    className="p-8 rounded-2xl bg-[#F3F4F6] border-l-4 border-[#C9A14A] hover:shadow-lg transition-all"
                  >
                    <h4 className="text-xl font-serif font-bold text-[#0B2A3A] mb-2">{feat.t}</h4>
                    <p className="text-gray-500 text-sm">{feat.d}</p>
                  </motion.div>
                ))}
             </div>
          </div>
          <div className="order-1 lg:order-2 grid grid-cols-2 gap-4">
             <motion.div 
               whileHover={{ y: -10 }}
               className="aspect-square bg-[#0B2A3A] rounded-2xl flex items-center justify-center p-8 overflow-hidden"
             >
                <img src="../src/aadi-pic/kunscalexuss-og.jpg" className="opacity-60 grayscale hover:grayscale-0 transition-all duration-700" alt="Work" />
             </motion.div>
             <motion.div 
               whileHover={{ y: 10 }}
               className="aspect-square bg-[#C9A14A] rounded-2xl mt-12 overflow-hidden"
             >
                <img src="https://images.unsplash.com/photo-1531834685032-c34bf0d84c77?auto=format&fit=crop&q=80&w=800" className="h-full w-full object-cover mix-blend-multiply" alt="Work" />
             </motion.div>
          </div>
        </div>
      </section>


      <section id="leadership" className="py-20 px-6 bg-slate-50 font-sans">
        <div className="max-w-7xl mx-auto">
    
    {/* Header */}
    <div className="text-center mb-16">
      <h2 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">
        Founders & Directors
      </h2>
      <div className="w-16 h-1.5 bg-yellow-500 mx-auto rounded-full mb-6"></div>
      <p className="text-slate-600 max-w-2xl mx-auto text-lg leading-relaxed">
        Guiding our vision with decades of hands-on expertise and a commitment to engineering excellence.
      </p>
    </div>

    {/* Cards Grid */}
    <div className="grid lg:grid-cols-2 gap-8">
      {[
        {
          name: "Mr. Shiva G",
          role: "Founder & Managing Director",
          image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80",
          description: "With over 16 years of hands-on experience, Mr. Shiva has led various large residential, commercial, and infrastructure projects, ensuring quality and strategic growth.",
          vision: "To transform AADI BRAHMA CONSTRUCTION into a respected industry leader prioritizing sustainability.",
          responsibilities: [
            { title: "Strategic Planning", desc: "Identifying growth and public/private sector opportunities." },
            { title: "Client Relations", desc: "Nurturing long-term business partnerships and satisfaction." },
            { title: "Risk Management", desc: "Ensuring projects remain within budget, schedule, and quality." }
          ]
        },
        {
          name: "Mr. Shashikumar B K",
          role: "Co-Founder & Technical Director",
          image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80",
          description: "A specialist in site execution and engineering solutions, ensuring every phase of construction adheres to the highest technical and safety standards.",
          vision: "Implementing cutting-edge technologies to create highly functional and safe built environments.",
          responsibilities: [
            { title: "Site Execution", desc: "Leading on-site teams and conducting regular site inspections." },
            { title: "Quality Control", desc: "Managing QA/QC systems to exceed regulatory requirements." },
            { title: "Technical Coordination", desc: "Syncing architects, engineers, and contractors for workflow." }
          ]
        }
      ].map((founder, index) => (
        <div 
          key={index}
          className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-200 transition-all duration-500 flex flex-col md:flex-row"
        >
          {/* Profile Image */}
          <div className="md:w-2/5 relative overflow-hidden">
            <img 
              src={founder.image} 
              alt={founder.name} 
              className="h-full w-full object-cover min-h-[350px] group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-transparent transition-colors duration-500"></div>
          </div>

          {/* Info Content */}
          <div className="md:w-3/5 p-8 flex flex-col">
            <div className="mb-6">
              <span className="text-yellow-600 font-bold text-xs uppercase tracking-widest bg-yellow-50 px-3 py-1 rounded-full">
                {founder.role}
              </span>
              <h3 className="text-2xl font-bold text-slate-900 mt-3">
                {founder.name}
              </h3>
              <p className="text-slate-500 text-sm mt-3 leading-relaxed">
                {founder.description}
              </p>
            </div>

            {/* Key Responsibilities */}
            <div className="space-y-4 flex-grow">
              {founder.responsibilities.map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-yellow-500 shrink-0" />
                  <div>
                    <h4 className="text-sm font-bold text-slate-800 leading-none mb-1">
                      {item.title}
                    </h4>
                    <p className="text-xs text-slate-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Vision Footer */}
            <div className="mt-8 pt-6 border-t border-slate-100">
              <p className="text-xs text-slate-400 italic">
                <span className="font-bold text-slate-600 not-italic uppercase tracking-tighter mr-2 text-[10px]">Vision:</span>
                {founder.vision}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
        </div>
      </section>


      {/* Services Grid with Staggered Entrance */}
      <section id="services" className="py-32 px-6 bg-[#0B2A3A] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[50%] h-full opacity-5 pointer-events-none">
          <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0,0 L100,0 L100,100 Z" fill="white" />
          </svg>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <SectionHeading 
            subtitle="Expertise" 
            title="Our Craftsmanship" 
            light={true}
          />
          
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <ServiceCard 
              icon={Building} 
              title="Industrial Projects" 
              desc="High-scale factory buildings and industrial structural works designed for peak durability."
            />
            <ServiceCard 
              icon={Building2} 
              title="Office Complexes" 
              desc="Modern corporate environments tailored for professional growth and productivity."
            />
            <ServiceCard 
              icon={Home} 
              title="Residential Units" 
              desc="Luxury apartments and villas built with engineering excellence and aesthetic beauty."
            />
            <ServiceCard 
              icon={Hammer} 
              title="Structural Works" 
              desc="Specialized RCC firefighting tanks, concrete works, and complex structural engineering."
            />
            <ServiceCard 
              icon={Layout} 
              title="Layout Development" 
              desc="End-to-end site planning and infrastructure development for gated communities."
            />
            <ServiceCard 
              icon={Construction} 
              title="Factory Buildings" 
              desc="Heavy-duty industrial buildings with specialized engineering requirements."
            />
          </motion.div>
        </div>
      </section>


 



      {/* Contact Section */}
      <section id="contact" className="py-32 px-6 bg-[#F3F4F6] relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
           <div className="bg-[#0B2A3A] rounded-[3rem] overflow-hidden shadow-2xl grid lg:grid-cols-2">
              <div className="p-12 lg:p-20 flex flex-col justify-center">
                 <h2 className="text-5xl font-serif font-bold text-white mb-8">Ready to start <br /><span className="text-[#C9A14A]">your legacy?</span></h2>
                 <p className="text-gray-400 mb-12 max-w-sm">Connect with our engineering consultants for a detailed project estimation and feasibility study.</p>
                 
                 <div className="space-y-8">
                    {[
                      { icon: Phone, label: "Hotline", val: "+91 9902205159 / +91 7204926520" },
                      { icon: Mail, label: "Email", val: "aadibrahmaconstruction@gmail.com" },
                      { icon: MapPin, label: "Headquarters", val: "No. 83, Ground Floor, 6th Main, Balaji Layout, Kodigehalli, Bengaluru - 560064" }
                    ].map((item, i) => (
                      <div key={i} className="flex gap-6 items-center group cursor-pointer">
                         <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-[#C9A14A] group-hover:bg-[#C9A14A] group-hover:text-[#0B2A3A] transition-all">
                            <item.icon size={20} />
                         </div>
                         <div>
                            <p className="text-[10px] font-bold tracking-[0.2em] text-gray-500 uppercase">{item.label}</p>
                            <p className="text-white font-medium">{item.val}</p>
                         </div>
                      </div>
                    ))}
                 </div>
              </div>

              <div className="bg-white p-12 lg:p-20">
                 <form className="space-y-8">
                    <div className="grid md:grid-cols-2 gap-8">
                       <div className="space-y-2">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Name</label>
                          <input className="w-full border-b-2 border-gray-100 py-3 focus:border-[#C9A14A] outline-none transition-colors" type="text" placeholder="ABCD" />
                       </div>
                       <div className="space-y-2">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Subject</label>
                          <select className="w-full border-b-2 border-gray-100 py-3 focus:border-[#C9A14A] outline-none bg-transparent transition-colors">
                             <option>New Construction</option>
                             <option>Renovation</option>
                             <option>Consultation</option>
                          </select>
                       </div>
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Email</label>
                       <input className="w-full border-b-2 border-gray-100 py-3 focus:border-[#C9A14A] outline-none transition-colors" type="email" placeholder="abcd@example.com" />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Message</label>
                       <textarea className="w-full border-b-2 border-gray-100 py-3 focus:border-[#C9A14A] outline-none transition-colors resize-none" rows="3" placeholder="Tell us about your dream..."></textarea>
                    </div>
                    <motion.button 
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full bg-[#0B2A3A] text-white py-6 rounded-2xl font-bold tracking-widest uppercase flex items-center justify-center gap-4 group"
                    >
                      Send Message <ArrowRight className="group-hover:translate-x-2 transition-transform" />
                    </motion.button>
                 </form>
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


{/* Floating WhatsApp Button */}
<a
  href="https://wa.me/+919902205159?text=Hi, I'm interested in your construction services."
  target="_blank"
  rel="noopener noreferrer"
  className="fixed bottom-6 right-6 z-50 group flex items-center gap-3"
>
  {/* Tooltip Label (appears on hover) */}
  <span className="bg-white text-slate-800 text-sm font-bold px-4 py-2 rounded-full shadow-xl border border-slate-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
    Chat with us
  </span>
  
  {/* Icon Container */}
  <div className="bg-[#25D366] p-4 rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 flex items-center justify-center">
    <svg 
      className="w-7 h-7 text-white fill-current" 
      viewBox="0 0 24 24"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  </div>
</a>




    </div>
  );
}