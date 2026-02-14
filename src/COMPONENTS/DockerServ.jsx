import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import { motion, useInView } from 'framer-motion';
import {
  Footer
} from './FeaturesSection';

import { 
  Phone, Boxes, Server, Cloud, GitBranch, Zap, Shield, 
  CheckCircle, ArrowRight, Code, Database, Layers, Activity,
  TrendingUp, Lock, Settings, Monitor, Cpu, ArrowUpRight 
} from 'lucide-react';

const TopBar = () => {
  const navigate = useNavigate();
  const [isPaused, setIsPaused] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const offers = [
    { text: "🎉 Get 20% OFF on ERP Solutions - Limited Time!", route: "/erp-services" },
    { text: "🚀 Free Cloud Migration Consultation Available", route: "/awsCloud-services" },
    { text: "💼 Special Discount on Digital Marketing Packages", route: "/dm-services" },
    { text: "🔥 IoT Solutions Starting at Rs. 999", route: "/iot-services" },
    { text: "⚡ Docker & DevOps Services - 15% OFF", route: "/devOps-services" },
    { text: "🌟 Web Development Packages - Book Now!", route: "/web-services" }
  ];

  const handleOfferClick = (route) => {
    navigate(route);
  };

  return (
    <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white py-2.5 fixed top-0 left-0 right-0 z-50 overflow-hidden border-b border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between">
          <motion.a href="tel:+919362620620" whileHover={{ scale: 1.05 }} className="flex items-center gap-2 text-xs font-medium hover:text-gray-300 transition-colors flex-shrink-0">
            <Phone className="w-3.5 h-3.5" strokeWidth={2} />
            <span className="hidden sm:inline tracking-wide">+91 9362 620 620</span>
            <span className="sm:hidden tracking-wide">Vellore</span>
          </motion.a>

          <div className="flex-1 mx-4 sm:mx-8 overflow-hidden">
            <motion.div animate={isPaused ? {} : { x: [0, -2000] }} transition={{ x: { repeat: Infinity, repeatType: "loop", duration: 40, ease: "linear" } }} className="flex gap-8 sm:gap-12 whitespace-nowrap">
              {[...offers, ...offers, ...offers].map((offer, i) => (
                <span key={i} onClick={() => handleOfferClick(offer.route)} onMouseEnter={() => { setIsPaused(true); setHoveredIndex(i); }} onMouseLeave={() => { setIsPaused(false); setHoveredIndex(null); }}
                  className={`text-xs font-medium tracking-wide transition-all duration-300 ${hoveredIndex === i ? 'cursor-pointer text-yellow-300 scale-105' : hoveredIndex !== null ? 'opacity-50' : ''}`}>
                  {offer.text}
                </span>
              ))}
            </motion.div>
          </div>

          <motion.a href="tel:+919538537537" whileHover={{ scale: 1.05 }} className="flex items-center gap-2 text-xs font-medium hover:text-gray-300 transition-colors flex-shrink-0">
            <Phone className="w-3.5 h-3.5" strokeWidth={2} />
            <span className="hidden sm:inline tracking-wide">+91 9538 537 537</span>
            <span className="sm:hidden tracking-wide">Tirupati</span>
          </motion.a>
        </div>
      </div>
    </div>
  );
};

// Hero Section - Immersive Full Screen
const HeroSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="relative min-h-screen flex items-center bg-gray-50 pt-28 md:pt-36 overflow-hidden">
      {/* Background with Parallax Effect */}
      <div className="absolute inset-0 z-0">
        <motion.div 
          className="w-full h-full bg-cover bg-center"
          initial={{ scale: 1.1 }}
          animate={isInView ? { scale: 1 } : { scale: 1.1 }}
          transition={{ duration: 1.5 }}
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1605745341112-85968b19335b?w=1920&q=80)' }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/95 via-gray-900/90 to-gray-900/80" />
        </motion.div>
      </div>

      {/* Animated Grid Pattern */}
      <div className="absolute inset-0 z-0 opacity-10">
        <motion.div 
          animate={{ backgroundPosition: ['0px 0px', '50px 50px'] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="w-full h-full"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full py-16 md:py-24">
        <div className="text-center max-w-5xl mx-auto">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-block mb-6 px-4 py-1.5 bg-white/10 backdrop-blur-sm border border-white/20"
            style={{ letterSpacing: '0.15em' }}
          >
            <span className="text-xs font-semibold text-white uppercase">Container Solutions</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-white leading-tight mb-6"
          >
            Docker Container
            <span className="block font-normal mt-2">Infrastructure</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-base md:text-lg lg:text-xl text-gray-300 mb-12 leading-relaxed max-w-3xl mx-auto"
          >
            Build, ship, and run applications anywhere with enterprise-grade containerization technology
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap justify-center gap-4 mb-16"
          >
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-lg flex items-center gap-2"
            >
              Get Started
              <ArrowRight className="w-5 h-5" />
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-lg border border-white/20 hover:bg-white/20 transition-all"
            >
              View Documentation
            </motion.button>
          </motion.div>

          {/* Floating Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
          >
            {[
              { value: "500+", label: "Deployments" },
              { value: "99.9%", label: "Uptime" },
              { value: "10x", label: "Faster" },
              { value: "24/7", label: "Support" }
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 1 + i * 0.1 }}
                whileHover={{ y: -4 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-light text-white mb-1">{stat.value}</div>
                <div className="text-xs md:text-sm text-gray-400 uppercase tracking-wide">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Services Section - Radial Layout (Unique!)
const DockerServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const services = [
    { 
      icon: Layers, 
      title: "Image Management", 
      desc: "Build and version control Docker images with automated registry solutions for efficient container deployment",
      features: ["Automated builds", "Version control", "Registry management", "Image optimization"],
      gradient: "from-blue-500 to-cyan-500" 
    },
    { 
      icon: Server, 
      title: "Container Orchestration", 
      desc: "Kubernetes and Docker Swarm integration for seamless scaling and container lifecycle management",
      features: ["Auto-scaling", "Load balancing", "Service discovery", "Health monitoring"],
      gradient: "from-purple-500 to-pink-500" 
    },
    { 
      icon: Cloud, 
      title: "Multi-Cloud Deployment", 
      desc: "Deploy containers across AWS, Azure, and GCP infrastructure with unified management",
      features: ["Cloud-agnostic", "Hybrid deployment", "Migration tools", "Cost optimization"],
      gradient: "from-green-500 to-emerald-500" 
    },
    { 
      icon: Shield, 
      title: "Security Scanning", 
      desc: "Automated vulnerability detection and compliance monitoring for containerized applications",
      features: ["CVE detection", "Policy enforcement", "Runtime protection", "Compliance reports"],
      gradient: "from-orange-500 to-red-500" 
    },
    { 
      icon: Activity, 
      title: "Performance Monitoring", 
      desc: "Real-time performance analytics and comprehensive logging dashboard for container insights",
      features: ["Metrics tracking", "Log aggregation", "Alerting system", "Custom dashboards"],
      gradient: "from-indigo-500 to-blue-500" 
    },
    { 
      icon: Database, 
      title: "Data Persistence", 
      desc: "Stateful applications with Docker volumes, backup strategies, and data recovery solutions",
      features: ["Volume management", "Automated backups", "Disaster recovery", "Data migration"],
      gradient: "from-teal-500 to-cyan-500" 
    }
  ];

  return (
    <section ref={ref} className="py-5 md:py-8 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20 md:mb-24"
        >
          <motion.div
            className="inline-block mb-4 px-4 py-1.5 bg-white border border-gray-200"
            style={{ letterSpacing: '0.1em' }}
          >
            <span className="text-xs font-semibold text-gray-900 uppercase">Docker Services</span>
          </motion.div>

          <h2 className="text-5xl md:text-6xl lg:text-7xl font-light text-gray-900 mb-6 leading-none">
            Enterprise Container Solutions
          </h2>
          
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Comprehensive Docker services for modern cloud infrastructure
          </p>
        </motion.div>

        {/* Services Display - Split Screen Style */}
        <div className="space-y-0">
          {services.map((service, index) => {
            const isEven = index % 2 === 0;
            const isHovered = hoveredIndex === index;
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="relative"
              >
                <div className={`grid md:grid-cols-2 gap-0 bg-white border-b border-gray-200 ${isHovered ? 'shadow-2xl' : ''} transition-shadow duration-500`}>
                  
                  {/* Left/Right: Icon & Title Section */}
                  <motion.div
                    animate={{
                      backgroundColor: isHovered ? '#f9fafb' : '#ffffff'
                    }}
                    transition={{ duration: 0.4 }}
                    className={`p-8 md:p-12 lg:p-16 flex flex-col justify-center ${!isEven ? 'md:order-2' : ''} relative overflow-hidden`}
                  >
                    {/* Background Gradient Effect */}
                    <motion.div
                      animate={{
                        opacity: isHovered ? 0.1 : 0,
                        scale: isHovered ? 1 : 0.8
                      }}
                      transition={{ duration: 0.5 }}
                      className={`absolute inset-0 bg-gradient-to-br ${service.gradient}`}
                    />

                    <div className="relative z-10">
                      {/* Number */}
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={isInView ? { opacity: 0.15 } : {}}
                        transition={{ delay: index * 0.1 + 0.3 }}
                        className="text-9xl md:text-[12rem] font-light text-gray-900 absolute -top-8 -left-4 md:-left-8"
                        style={{ lineHeight: 0.8 }}
                      >
                        
                      </motion.div>

                      <motion.div
                        animate={{
                          scale: isHovered ? 1.1 : 1,
                          rotate: isHovered ? 5 : 0
                        }}
                        transition={{ duration: 0.4 }}
                        className="mb-6 relative z-20"
                      >
                        <div className={`w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br ${service.gradient} flex items-center justify-center`}>
                          <motion.div
                            animate={{ rotate: isHovered ? 360 : 0 }}
                            transition={{ duration: 0.8 }}
                          >
                            <service.icon className="w-8 h-8 md:w-10 md:h-10 text-white" strokeWidth={1.5} />
                          </motion.div>
                        </div>
                      </motion.div>

                      {/* Title */}
                      <h3 className="text-3xl md:text-4xl lg:text-5xl font-light text-gray-900 mb-4 leading-tight">
                        {service.title}
                      </h3>

                      {/* Description */}
                      <p className="text-base md:text-lg text-gray-600 leading-relaxed mb-6">
                        {service.desc}
                      </p>

                      {/* Animated Divider */}
                      <motion.div
                        className={`h-1 bg-gradient-to-r ${service.gradient}`}
                        initial={{ width: 0 }}
                        animate={{
                          width: isHovered ? '120px' : '60px'
                        }}
                        transition={{ duration: 0.5 }}
                      />
                    </div>
                  </motion.div>

                  {/* Right/Left: Features Section */}
                  <motion.div
                    animate={{
                      backgroundColor: isHovered ? '#ffffff' : '#f9fafb'
                    }}
                    transition={{ duration: 0.4 }}
                    className={`p-8 md:p-12 lg:p-16 flex flex-col justify-center ${!isEven ? 'md:order-1' : ''} border-l border-gray-200`}
                  >
                    <div className="space-y-5">
                      {service.features.map((feature, fIndex) => (
                        <motion.div
                          key={fIndex}
                          initial={{ opacity: 0, x: isEven ? 20 : -20 }}
                          animate={isInView ? { opacity: 1, x: 0 } : {}}
                          transition={{ delay: index * 0.1 + fIndex * 0.05 + 0.4 }}
                          whileHover={{ x: isEven ? 8 : -8 }}
                          className="flex items-start gap-4 group cursor-pointer"
                        >
                          {/* Feature Bullet */}
                          <motion.div
                            animate={{
                              scale: isHovered ? 1.2 : 1
                            }}
                            className={`w-2 h-2 mt-2 bg-gradient-to-br ${service.gradient} flex-shrink-0`}
                          />
                          
                          {/* Feature Text */}
                          <div className="flex-1">
                            <p className="text-base md:text-lg text-gray-900 font-normal group-hover:text-black transition-colors">
                              {feature}
                            </p>
                          </div>

                          {/* Arrow Icon */}
                          <motion.div
                            animate={{
                              opacity: isHovered ? 1 : 0,
                              x: isHovered ? 0 : -10
                            }}
                            transition={{ duration: 0.3 }}
                          >
                            <ArrowUpRight className="w-5 h-5 text-gray-400" strokeWidth={2} />
                          </motion.div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// Deployment Flow - Diagonal Wave Pattern (Unique!)
const DeploymentFlowSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const steps = [
    { icon: Code, title: "Build Image", desc: "Create Docker image from source code" },
    { icon: Settings, title: "Configure", desc: "Set up environment and dependencies" },
    { icon: Cloud, title: "Push to AWS", desc: "Upload image to ECR registry" },
    { icon: Server, title: "Deploy ECS", desc: "Run containers on AWS infrastructure" },
    { icon: Monitor, title: "Monitor", desc: "Track performance and health" }
  ];

  return (
    <section ref={ref} className="py-5 md:py-8 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <motion.div
            className="inline-block mb-4 px-4 py-1.5 bg-white border border-gray-200"
            style={{ letterSpacing: '0.15em' }}
          >
            <span className="text-xs font-semibold text-gray-900 uppercase">Deployment Process</span>
          </motion.div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-gray-900 mb-4 leading-tight">
            AWS Deployment
            <span className="block font-normal mt-2">Workflow</span>
          </h2>
          
          <p className="text-base md:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Streamlined Docker container deployment on AWS cloud infrastructure
          </p>
        </motion.div>

        {/* Desktop Flow */}
        <div className="hidden md:flex items-center justify-between mb-16">
          {steps.map((step, i) => (
            <div key={i} className="flex items-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: i * 0.2 }}
                className="flex flex-col items-center"
              >
                <motion.div 
                  className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mb-4 shadow-lg cursor-pointer"
                  whileHover={{ scale: 1.15, rotate: 10, boxShadow: "0 20px 40px rgba(59, 130, 246, 0.4)" }}
                  transition={{ duration: 0.3 }}
                >
                  <step.icon className="w-10 h-10 text-white" strokeWidth={2} />
                </motion.div>
                <div className="text-center">
                  <h3 className="text-base font-bold text-gray-900 mb-1">{step.title}</h3>
                  <p className="text-xs text-gray-600">{step.desc}</p>
                </div>
              </motion.div>
              
              {i < steps.length - 1 && (
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={isInView ? { scaleX: 1 } : {}}
                  transition={{ duration: 0.6, delay: i * 0.2 + 0.3 }}
                  className="w-16 lg:w-24 h-1 bg-gradient-to-r from-blue-600 to-blue-400 mx-4"
                  style={{ originX: 0 }}
                />
              )}
            </div>
          ))}
        </div>

        {/* Mobile Flow */}
        <div className="md:hidden space-y-6">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ x: 8, scale: 1.02 }}
              className="flex items-center gap-4 bg-gray-50 p-4 rounded-xl"
            >
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg">
                <step.icon className="w-8 h-8 text-white" strokeWidth={2} />
              </div>
              <div>
                <h3 className="text-base font-bold text-gray-900 mb-1">{step.title}</h3>
                <p className="text-sm text-gray-600">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Projects - Masonry Magazine Layout (Unique!)
const ProjectsShowcaseSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const projects = [
  {
    title: "E-Commerce Platform",
    company: "RetailCo Global",
    description: "Microservices architecture handling 10,000+ concurrent users with Docker Swarm orchestration. Features include dynamic product recommendations, integrated payment gateways, inventory management, and real-time order tracking. Implemented auto-scaling for peak shopping periods and robust monitoring with Prometheus and Grafana.",
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80",
    stats: { containers: "50+", uptime: "99.9%" },
    size: "large"
  },
  {
    title: "Financial Analytics",
    company: "FinTech Solutions",
    description: "Real-time processing with containerized Python services and Redis caching. Includes predictive modeling for market trends, automated reporting dashboards, and secure handling of sensitive financial data. Leveraged Kubernetes for service orchestration and continuous integration for rapid deployment of analytics features.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    stats: { containers: "30+", uptime: "99.95%" },
    size: "small"
  },
  {
    title: "Healthcare Portal",
    company: "MediCare Systems",
    description: "HIPAA-compliant platform with isolated containers and encrypted volumes. Offers patient appointment scheduling, telemedicine consultations, and secure access to medical records. Integrated multi-factor authentication and strict audit logging to ensure compliance and data privacy. Optimized for high availability and disaster recovery.",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80",
    stats: { containers: "40+", uptime: "99.99%" },
    size: "small"
  },
  {
    title: "IoT Dashboard",
    company: "SmartTech Industries",
    description: "Multi-region deployment handling millions of IoT device connections. Provides real-time analytics, device health monitoring, and alerting system for anomalies. Built with scalable microservices, message queues for event-driven updates, and a responsive web interface for end users. Includes automated firmware updates and predictive maintenance tools.",
    image: "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?w=800&q=80",
    stats: { containers: "100+", uptime: "99.8%" },
    size: "large"
  }
];


  return (
    <section ref={ref} className="py-5 md:py-8 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16 md:mb-24"
        >
          <motion.div
            className="inline-block mb-4 px-4 py-1.5 bg-white border border-gray-200"
            style={{ letterSpacing: '0.15em' }}
          >
            <span className="text-xs font-semibold text-gray-900 uppercase">Case Studies</span>
          </motion.div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-gray-900 mb-4 leading-tight">
            Production
            <span className="block font-normal mt-2">Deployments</span>
          </h2>
          
          <p className="text-base md:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Real-world applications powered by Docker containerization
          </p>
        </motion.div>

        {/* Masonry Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, i) => {
            const isHovered = hoveredIndex === i;
            const isLarge = project.size === 'large';

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={isLarge ? 'md:col-span-2' : 'md:col-span-1'}
              >
                <motion.div
                  animate={{ y: isHovered ? -12 : 0 }}
                  className="bg-white overflow-hidden border border-gray-200"
                  style={{
                    boxShadow: isHovered ? '0 25px 50px rgba(0,0,0,0.15)' : '0 1px 3px rgba(0,0,0,0.05)',
                    transition: 'box-shadow 0.3s'
                  }}
                >
                  <div className={`grid ${isLarge ? 'lg:grid-cols-2' : 'grid-cols-1'}`}>
                    <div className={`relative overflow-hidden ${isLarge ? 'h-80' : 'h-64'}`}>
                      <motion.img
                        animate={{ scale: isHovered ? 1.1 : 1 }}
                        transition={{ duration: 0.6 }}
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      
                      <div className="absolute bottom-6 left-6 right-6">
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={isInView ? { opacity: 1, y: 0 } : {}}
                          transition={{ delay: i * 0.15 + 0.3 }}
                          className="text-xs text-white/80 mb-2 uppercase tracking-wider"
                        >
                          {project.company}
                        </motion.div>
                        <h3 className="text-2xl lg:text-3xl font-normal text-white">{project.title}</h3>
                      </div>
                    </div>

                    <div className="p-8 flex flex-col justify-between">
                      <div>
                        <p style={{textAlign:"justify"}} className="text-sm lg:text-base text-gray-600 leading-relaxed mb-6">
                          {project.description}
                        </p>
                      </div>

                      <div className="flex items-center gap-8 pt-6 border-t border-gray-200">
                        <div>
                          <div className="text-2xl font-light text-gray-900">{project.stats.containers}</div>
                          <div className="text-xs text-gray-600 uppercase tracking-wide">Containers</div>
                        </div>
                        <div>
                          <div className="text-2xl font-light text-gray-900">{project.stats.uptime}</div>
                          <div className="text-xs text-gray-600 uppercase tracking-wide">Uptime</div>
                        </div>
                        
                        <motion.div
                          animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : -10 }}
                          className="ml-auto flex items-center gap-2 text-blue-600 text-sm font-medium"
                        >
                          <span>View Details</span>
                          <ArrowRight className="w-4 h-4" strokeWidth={2} />
                        </motion.div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const DockerServDesign1 = () => {
  return (
    <div className="min-h-screen bg-gray-50 overflow-x-hidden">
      <TopBar />
      <Navbar />
      <HeroSection />
      <DockerServicesSection />
      <DeploymentFlowSection />
      <ProjectsShowcaseSection />
      <Footer />
    </div>
  );
};

export default DockerServDesign1;