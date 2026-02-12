import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  Footer
} from './FeaturesSection';

import { 
  ChevronDown, Code, Smartphone, TrendingUp, Cloud, Server, Database, Cpu, Globe, Boxes,
  Shield, Zap, Users, Award, Star, ArrowRight, Linkedin, Twitter, Facebook, Instagram, 
  Mail, Phone, MapPin, ChevronLeft, ChevronRight, CheckCircle, Target, Clock, ThumbsUp, 
  Lightbulb, Menu, X, ExternalLink, Sparkles, Rocket, Heart, Briefcase, Layout, BarChart3,
  Lock, Layers, GitBranch, Monitor, Wifi, Settings, Brain, Activity, ShieldCheck, 
  Smartphone as MobileIcon, Home, Thermometer, CreditCard, Factory, Radio, Gauge,
  BrainCircuit, Building2, CircuitBoard, Waves, Power, Eye, Network
} from 'lucide-react';


const TopBar = () => {
  const navigate = useNavigate();
  const [isPaused, setIsPaused] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const offers = [
    { 
      text: "🎉 Get 20% OFF on ERP Solutions - Limited Time!",
      route: "/erp-services"
    },
    { 
      text: "🚀 Free Cloud Migration Consultation Available",
      route: "/awsCloud-services"
    },
    { 
      text: "💼 Special Discount on Digital Marketing Packages",
      route: "/dm-services"
    },
    { 
      text: "🔥 IoT Solutions Starting at Rs. 999",
      route: "/iot-services"
    },
    { 
      text: "⚡ Docker & DevOps Services - 15% OFF",
      route: "/devOps-services"
    },
    { 
      text: "🌟 Web Development Packages - Book Now!",
      route: "/web-services"
    }
  ];

  const handleOfferClick = (route) => {
    navigate(route);
  };

  return (
    <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white py-2.5 fixed top-0 left-0 right-0 z-50 overflow-hidden border-b border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between">
          {/* Left Phone */}
          <motion.a
            href="tel:+919362620620"
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 text-xs font-medium hover:text-gray-300 transition-colors flex-shrink-0"
          >
            <Phone className="w-3.5 h-3.5" strokeWidth={2} />
            <span className="hidden sm:inline tracking-wide">+91 9362 620 620</span>
            <span className="sm:hidden tracking-wide">Vellore</span>
          </motion.a>

          {/* Middle Scrolling Offers */}
          <div className="flex-1 mx-4 sm:mx-8 overflow-hidden">
            <motion.div
              animate={isPaused ? {} : { x: [0, -2000] }}
              transition={{ 
                x: { 
                  repeat: Infinity, 
                  repeatType: "loop", 
                  duration: 40, 
                  ease: "linear" 
                } 
              }}
              className="flex gap-8 sm:gap-12 whitespace-nowrap"
            >
              {[...offers, ...offers, ...offers].map((offer, i) => (
                <span 
                  key={i} 
                  onClick={() => handleOfferClick(offer.route)}
                  onMouseEnter={() => {
                    setIsPaused(true);
                    setHoveredIndex(i);
                  }}
                  onMouseLeave={() => {
                    setIsPaused(false);
                    setHoveredIndex(null);
                  }}
                  className={`text-xs font-medium tracking-wide transition-all duration-300 ${
                    hoveredIndex === i 
                      ? 'cursor-pointer text-yellow-300 scale-105' 
                      : hoveredIndex !== null 
                        ? 'opacity-50' 
                        : ''
                  }`}
                >
                  {offer.text}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right Phone */}
          <motion.a
            href="tel:+919538537537"
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 text-xs font-medium hover:text-gray-300 transition-colors flex-shrink-0"
          >
            <Phone className="w-3.5 h-3.5" strokeWidth={2} />
            <span className="hidden sm:inline tracking-wide">+91 9538 537 537</span>
            <span className="sm:hidden tracking-wide">Tirupati</span>
          </motion.a>
        </div>
      </div>
    </div>
  );
};

// Hero Section with Video Background
const HeroSection = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="relative h-screen overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="https://media.istockphoto.com/id/2196059980/video/hyperlapse-smart-city-wireless-network-signal-data-transmission-high-speed-and-connection-of.mp4?s=mp4-640x640-is&k=20&c=pZE89-Ih8d6u7Ve1bQt1aXVHCBE0duD3j2no6k6QgXQ=" type="video/mp4" />
        </video>
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80" />
        
        {/* Animated Circuit Lines */}
        <motion.div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'linear-gradient(rgba(59, 130, 246, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(59, 130, 246, 0.3) 1px, transparent 1px)',
            backgroundSize: '100px 100px',
          }}
          animate={{
            backgroundPosition: ['0px 0px', '100px 100px'],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center justify-center px-4">
        <div className="max-w-5xl mx-auto text-center">
          
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block mb-8 mt-20 px-4 py-1.5 bg-white/10 backdrop-blur-md border border-white/20"
            style={{ letterSpacing: '0.15em' }}
          >
            <span className="text-xs font-semibold text-white uppercase">Internet of Things Solutions</span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-white leading-tight mb-4"
          >
            Transform Your World
            <span className="block font-normal mt-2">with Smart IoT</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-base md:text-lg lg:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed mb-12"
          >
            Connect, monitor, and control devices seamlessly with our cutting-edge IoT solutions. 
            Building smarter homes, cities, and industries through innovative technology.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <motion.button
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-sm uppercase tracking-wide flex items-center gap-2 shadow-xl"
              style={{ letterSpacing: '0.1em' }}
            >
              <span>Explore Services</span>
              <ArrowRight className="w-5 h-5" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white/10 backdrop-blur-md border-2 border-white/30 text-white font-semibold text-sm uppercase tracking-wide flex items-center gap-2"
              style={{ letterSpacing: '0.1em' }}
            >
              <Sparkles className="w-5 h-5" />
              <span>View Projects</span>
            </motion.button>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2"
            >
              <motion.div
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-1 h-2 bg-white/70 rounded-full"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Circuit Board Services Section
const CircuitServicesSection = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const services = [
    {
      icon: Home,
      title: 'Home Automation',
      desc: 'Smart living spaces with automated controls',
      color: '#d97706',
      number: '01',
    },
    {
      icon: Factory,
      title: 'Industrial IoT',
      desc: 'Real-time monitoring and optimization',
      color: '#92400e',
      number: '02',
    },
    {
      icon: Building2,
      title: 'Smart Buildings',
      desc: 'Intelligent commercial infrastructure',
      color: '#78716c',
      number: '03',
    },
    {
      icon: Thermometer,
      title: 'Environment Monitor',
      desc: 'Air quality and climate tracking',
      color: '#0891b2',
      number: '04',
    },
    {
      icon: Radio,
      title: 'Asset Tracking',
      desc: 'GPS-enabled device management',
      color: '#ea580c',
      number: '05',
    },
    {
      icon: BrainCircuit,
      title: 'AI Analytics',
      desc: 'Machine learning insights',
      color: '#1c1917',
      number: '06',
    },
  ];

  return (
    <section ref={ref} className="py-20 md:py-24 bg-white relative overflow-hidden">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          className="text-center mb-12 md:mb-20"
        >
          <motion.div
            className="inline-block mb-4 px-4 py-1.5 bg-stone-100 border border-stone-200 rounded-full"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            style={{ letterSpacing: '0.15em' }}
          >
            <span className="text-xs font-semibold text-stone-700 uppercase">Our IoT Services</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-stone-900 mb-4 leading-tight"
          >
            Connected Solutions
            <span className="block font-normal mt-2 text-amber-700">Network Architecture</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-base md:text-lg lg:text-xl text-stone-600 max-w-3xl mx-auto leading-relaxed"
          >
            Six core IoT capabilities interconnected for seamless integration
          </motion.p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => {
            const isHovered = hoveredIndex === i;

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="relative group"
              >
                <motion.div
                  animate={{
                    y: isHovered ? -8 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className="relative bg-white p-8 border border-stone-200 hover:border-stone-900 transition-all duration-300"
                  style={{
                    boxShadow: isHovered ? '0 20px 60px rgba(0,0,0,0.08)' : '0 2px 8px rgba(0,0,0,0.04)',
                  }}
                >
                  {/* Number */}
                  <div className="text-6xl font-light text-stone-200 mb-4 select-none">
                    {service.number}
                  </div>

                  {/* Icon */}
                  <motion.div
                    animate={{
                      scale: isHovered ? 1.1 : 1,
                    }}
                    transition={{ duration: 0.3 }}
                    className="w-14 h-14 rounded-full flex items-center justify-center mb-6 transition-colors"
                    style={{
                      backgroundColor: isHovered ? service.color : '#f5f5f4',
                    }}
                  >
                    <service.icon 
                      className="w-7 h-7 transition-colors" 
                      strokeWidth={1.5} 
                      style={{ color: isHovered ? 'white' : service.color }}
                    />
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-xl lg:text-2xl font-normal text-stone-900 mb-2 leading-tight">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm lg:text-base text-stone-600 leading-relaxed">
                    {service.desc}
                  </p>

                  {/* Accent Line */}
                  <motion.div
                    animate={{
                      width: isHovered ? '100%' : '0%',
                    }}
                    transition={{ duration: 0.3 }}
                    className="absolute bottom-0 left-0 h-0.5"
                    style={{ backgroundColor: service.color }}
                  />
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};


// Projects Section with Professional Typography
const ProjectsSection = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [activeProject, setActiveProject] = useState(0);

  const projects = [
    {
      name: 'Smart City Infrastructure',
      description: 'Comprehensive IoT network for urban monitoring including traffic management, waste management, and street lighting optimization across major metropolitan areas.',
      image: 'https://lh3.googleusercontent.com/p/AF1QipOFnbPbnO3luOV_y_JKiarMb_ggWsprcRyuQS2a=s1360-w1360-h1020-rw',
      category: 'Urban Development',
      stats: { devices: '10K+', coverage: '500km²', efficiency: '45%' },
      color: '#3b82f6',
      gradient: 'from-blue-600 to-cyan-600',
    },
    {
      name: 'Industrial Automation Hub',
      description: 'Advanced manufacturing facility equipped with IoT sensors for real-time production monitoring, quality control, and predictive maintenance systems.',
      image: 'https://lh3.googleusercontent.com/p/AF1QipMhOnZ46cjlaXSCJRYEopzCDy25Sqf_xbgWd43B=s1360-w1360-h1020-rw',
      category: 'Manufacturing',
      stats: { devices: '5K+', uptime: '99.9%', efficiency: '60%' },
      color: '#f97316',
      gradient: 'from-orange-600 to-red-600',
    },
    {
      name: 'Smart Agriculture Network',
      description: 'IoT-enabled precision farming system with soil moisture sensors, weather stations, and automated irrigation for optimal crop yield and water conservation.',
      image: 'https://lh3.googleusercontent.com/p/AF1QipOS_tI8zje4h1KdDJUfY60jwPspfAm6IR28gGvM=s1360-w1360-h1020-rw',
      category: 'Agriculture',
      stats: { farms: '200+', savings: '40%', yield: '+35%' },
      color: '#10b981',
      gradient: 'from-green-600 to-emerald-600',
    },
    {
      name: 'Healthcare Monitoring System',
      description: 'Patient monitoring platform with wearable IoT devices tracking vital signs, medication adherence, and emergency alert systems for elderly care facilities.',
      image: 'https://lh3.googleusercontent.com/p/AF1QipPcUTUIpQMbfA6gSHo1RKTCRKdcuzSYqTXjTjQ8=s1360-w1360-h1020-rw',
      category: 'Healthcare',
      stats: { patients: '2K+', alerts: '24/7', accuracy: '98%' },
      color: '#a855f7',
      gradient: 'from-purple-600 to-pink-600',
    },
    {
      name: 'Energy Management Platform',
      description: 'Smart grid infrastructure with IoT meters for real-time energy consumption monitoring, renewable energy integration, and automated demand response.',
      image: 'https://lh3.googleusercontent.com/p/AF1QipPjl3EvY1LNUDPT8fKPOMSmnJPXSQdlun45Wmr7=s1360-w1360-h1020-rw',
      category: 'Energy',
      stats: { meters: '15K+', savings: '30%', renewable: '55%' },
      color: '#f59e0b',
      gradient: 'from-amber-600 to-yellow-600',
    },
  ];

  return (
    <section ref={ref} className="py-4 md:py-4 bg-white relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          className="text-center mb-12 md:mb-20"
        >
          <motion.div
            className="inline-block mb-4 px-4 py-1.5 bg-gray-50 border border-gray-200"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            style={{ letterSpacing: '0.15em' }}
          >
            <span className="text-xs font-semibold text-gray-900 uppercase">Featured Innovations</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-gray-900 mb-4 leading-tight"
          >
            Real-World Impact
            <span className="block font-normal mt-2">IoT Deployments</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-base md:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
          >
            Five transformative projects demonstrating the power of connected technology
          </motion.p>
        </motion.div>

        {/* Main Featured Project */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <div className="relative rounded-lg overflow-hidden">
            
            <div className="relative bg-gray-50 border border-gray-200 rounded-lg overflow-hidden">
              <div className="grid md:grid-cols-2 gap-0">
                {/* Image Side */}
                <div className="relative h-96 md:h-auto overflow-hidden group">
                  <motion.img
                    key={activeProject}
                    initial={{ scale: 1.2, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    src={projects[activeProject].image}
                    alt={projects[activeProject].name}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Category Badge */}
                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="absolute top-6 left-6"
                  >
                    <span 
                      className={`px-4 py-2 bg-gradient-to-r ${projects[activeProject].gradient} text-white text-xs font-semibold uppercase tracking-wide shadow-lg`}
                      style={{ letterSpacing: '0.1em' }}
                    >
                      {projects[activeProject].category}
                    </span>
                  </motion.div>
                </div>

                {/* Content Side */}
                <div className="p-8 md:p-12 flex flex-col justify-center bg-white">
                  <motion.div
                    key={`content-${activeProject}`}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                  >
                    
                    <h3 className="text-3xl md:text-4xl lg:text-5xl font-light text-gray-900 mb-4 leading-tight">
                      <span className="block font-normal">{projects[activeProject].name}</span>
                    </h3>

                    <p className="text-base md:text-lg text-gray-600 leading-relaxed mb-8">
                      {projects[activeProject].description}
                    </p>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-6 mb-8 pb-8 border-b border-gray-200">
                      {Object.entries(projects[activeProject].stats).map(([key, value], i) => (
                        <motion.div
                          key={key}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.4 + i * 0.1 }}
                        >
                          <div className="text-2xl md:text-3xl font-normal text-gray-900 mb-1">
                            {value}
                          </div>
                          <div 
                            className="text-xs text-gray-500 uppercase font-semibold" 
                            style={{ letterSpacing: '0.1em' }}
                          >
                            {key}
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    {/* CTA Button */}
                    <motion.button
                      whileHover={{ scale: 1.05, x: 5 }}
                      whileTap={{ scale: 0.95 }}
                      className={`flex items-center gap-2 px-6 py-3 bg-gradient-to-r ${projects[activeProject].gradient} text-white font-semibold text-sm uppercase tracking-wide`}
                      style={{ letterSpacing: '0.1em' }}
                    >
                      <span>View Details</span>
                      <ArrowRight className="w-5 h-5" />
                    </motion.button>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Project Thumbnails */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onClick={() => setActiveProject(index)}
              className={`relative group cursor-pointer rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                activeProject === index ? 'border-gray-900 ring-2 ring-gray-900 ring-offset-2' : 'border-gray-200 hover:border-gray-400'
              }`}
            >
              
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                
                {/* Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t ${
                  activeProject === index 
                    ? 'from-black/60 to-transparent' 
                    : 'from-black/80 to-black/40 group-hover:from-black/60'
                } transition-all duration-300`} />

                {/* Project Name */}
                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <h4 className="text-xs font-normal text-white line-clamp-2">
                    {project.name}
                  </h4>
                </div>

                {/* Active Indicator */}
                {activeProject === index && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute top-2 right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg"
                  >
                    <CheckCircle className="w-5 h-5 text-gray-900" />
                  </motion.div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const IotServ = () => {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <TopBar />
      <Navbar />

      <HeroSection />
      <CircuitServicesSection />
      <ProjectsSection />

      <Footer />
    </div>
  );
};

export default IotServ;