import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  Footer
} from './FeaturesSection';

import { 
  Phone, Cloud, Server, Database, Shield, Zap, Lock, 
  Globe, ArrowRight, CheckCircle, Layers, GitBranch, 
  Activity, Settings, Cpu, TrendingUp, BarChart3, Code,
  Boxes, Monitor, Workflow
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
          <motion.a
            href="tel:+919362620620"
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 text-xs font-medium hover:text-gray-300 transition-colors flex-shrink-0"
          >
            <Phone className="w-3.5 h-3.5" strokeWidth={2} />
            <span className="hidden sm:inline tracking-wide">+91 9362 620 620</span>
            <span className="sm:hidden tracking-wide">Vellore</span>
          </motion.a>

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

// Hero Section - Professional Unique Design
const HeroSection = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="relative min-h-screen flex items-center bg-gray-50 overflow-hidden pt-20">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgb(0 0 0) 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      {/* Gradient Orbs */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1]
        }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-20 right-20 w-96 h-96 bg-blue-400 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.1, 0.15, 0.1]
        }}
        transition={{ duration: 10, repeat: Infinity, delay: 1 }}
        className="absolute bottom-20 left-20 w-96 h-96 bg-purple-400 rounded-full blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-32" ref={ref}>
        <div className="max-w-4xl mx-auto text-center">
          
          {/* Label */}
          <motion.div
            className="inline-block mb-6 px-4 py-2 bg-white border border-gray-200"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            style={{ letterSpacing: '0.15em' }}
          >
            <span className="text-xs font-semibold text-gray-900 uppercase">Amazon Web Services</span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-gray-900 mb-4 leading-tight"
          >
            Cloud Infrastructure
            <span className="block font-normal mt-2">Built for Scale</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-base md:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-12"
          >
            Deploy, manage, and scale applications with enterprise-grade AWS solutions. 
            99.99% uptime guaranteed with 24/7 expert support.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
          >
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 bg-gray-900 text-white font-semibold text-sm md:text-base transition-all duration-300"
              style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}
            >
              Start Free Trial
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02, borderColor: '#111827' }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 bg-white text-gray-900 font-semibold border-2 border-gray-300 text-sm md:text-base transition-all duration-300"
            >
              Schedule Consultation
            </motion.button>
          </motion.div>

          {/* AWS Services List */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="border-t border-gray-200 pt-12"
          >
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 md:gap-8">
              {[
                { name: "EC2", icon: Server },
                { name: "RDS", icon: Database },
                { name: "S3", icon: Cloud },
                { name: "Lambda", icon: Zap },
                { name: "CloudFront", icon: Globe },
                { name: "Security", icon: Shield }
              ].map((service, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 1 + i * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="text-center cursor-pointer"
                >
                  <div className="w-12 h-12 mx-auto mb-3 bg-white border border-gray-200 flex items-center justify-center transition-all duration-300 hover:border-gray-900">
                    <service.icon className="w-6 h-6 text-gray-900" strokeWidth={1.5} />
                  </div>
                  <span className="text-xs font-medium text-gray-600">{service.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="grid grid-cols-3 gap-8 mt-16 pt-12 border-t border-gray-200"
          >
            {[
              { value: "500+", label: "Projects Deployed" },
              { value: "99.99%", label: "Uptime SLA" },
              { value: "24/7", label: "Support" }
            ].map((stat, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -2 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl lg:text-5xl font-light text-gray-900 mb-2">{stat.value}</div>
                <div className="text-xs md:text-sm text-gray-600 font-medium tracking-wide uppercase" style={{ letterSpacing: '0.1em' }}>{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// AWS Services Section - Professional Unique Design
const ServicesGrid = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const services = [
    { icon: Server, title: "EC2 Instances", description: "Scalable virtual servers with auto-scaling and load balancing", gradient: "from-orange-500 to-red-500" },
    { icon: Database, title: "RDS & DynamoDB", description: "Managed databases with automatic backups and replication", gradient: "from-blue-500 to-cyan-500" },
    { icon: Cloud, title: "S3 Storage", description: "Secure object storage with 99.999999999% durability", gradient: "from-green-500 to-emerald-500" },
    { icon: Shield, title: "Security & IAM", description: "Enterprise-grade security and access management", gradient: "from-purple-500 to-pink-500" },
    { icon: Zap, title: "Lambda Functions", description: "Serverless computing without managing infrastructure", gradient: "from-yellow-500 to-orange-500" },
    { icon: Globe, title: "CloudFront CDN", description: "Global content delivery with low latency", gradient: "from-indigo-500 to-blue-500" },
    { icon: Lock, title: "VPC & Networking", description: "Isolated network environments with full control", gradient: "from-rose-500 to-pink-500" },
    { icon: Activity, title: "CloudWatch", description: "Real-time monitoring with metrics and alerts", gradient: "from-teal-500 to-cyan-500" }
  ];

  return (
    <section className="py-20 md:py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <motion.div
            className="inline-block mb-6 px-4 py-2 bg-gray-50 border border-gray-200"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            style={{ letterSpacing: '0.15em' }}
          >
            <span className="text-xs font-semibold text-gray-900 uppercase">AWS Services</span>
          </motion.div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-gray-900 mb-4 leading-tight">
            Complete Cloud
            <span className="block font-normal mt-2">Infrastructure Stack</span>
          </h2>

          <p className="text-base md:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Comprehensive AWS solutions covering compute, storage, databases, security, and more
          </p>
        </motion.div>

        {/* Services Grid - Bento Style */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-gray-200">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.05, duration: 0.5 }}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="bg-white p-8 relative group cursor-pointer"
              style={{
                boxShadow: hoveredIndex === i ? '0 8px 32px rgba(0,0,0,0.08)' : 'none',
                transition: 'box-shadow 0.3s ease'
              }}
            >
              <motion.div
                animate={{
                  scale: hoveredIndex === i ? 1.05 : 1,
                }}
                transition={{ duration: 0.3 }}
                className={`w-12 h-12 bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6`}
              >
                <service.icon className="w-6 h-6 text-white" strokeWidth={1.5} />
              </motion.div>

              <h3 className="text-xl lg:text-2xl font-normal text-gray-900 mb-3 leading-tight">
                {service.title}
              </h3>

              <p className="text-sm lg:text-base text-gray-600 leading-relaxed">
                {service.description}
              </p>

              {/* Hover Line */}
              <motion.div
                animate={{
                  scaleX: hoveredIndex === i ? 1 : 0
                }}
                transition={{ duration: 0.3 }}
                className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r ${service.gradient} origin-left`}
              />

              {/* Number Badge */}
              <div
                className="absolute top-6 right-6 text-6xl font-light"
                style={{
                  color: hoveredIndex === i ? 'rgba(0,0,0,0.04)' : 'rgba(0,0,0,0.02)',
                  transition: 'color 0.3s ease'
                }}
              >
                {String(i + 1).padStart(2, '0')}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Deployment Timeline - Design 2
const DeploymentTimeline = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const phases = [
    {
      phase: "Phase 1",
      title: "Discovery & Planning",
      description: "Architecture design and resource estimation",
      icon: Activity,
      duration: "1-2 Weeks"
    },
    {
      phase: "Phase 2",
      title: "Infrastructure Provisioning",
      description: "Setting up VPC, security groups, and core services",
      icon: Layers,
      duration: "1 Week"
    },
    {
      phase: "Phase 3",
      title: "Application Migration",
      description: "Deploying applications with CI/CD pipelines",
      icon: GitBranch,
      duration: "2-3 Weeks"
    },
    {
      phase: "Phase 4",
      title: "Testing & Optimization",
      description: "Performance tuning and cost optimization",
      icon: TrendingUp,
      duration: "1 Week"
    },
    {
      phase: "Phase 5",
      title: "Go Live & Support",
      description: "Production deployment with 24/7 monitoring",
      icon: CheckCircle,
      duration: "Ongoing"
    }
  ];

  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          className="text-center mb-16 md:mb-20"
        >
          <motion.p 
            className="text-sm font-semibold tracking-widest text-gray-500 uppercase mb-4"
          >
            Deployment Process
          </motion.p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            From Planning to
            <span className="block font-light mt-2">Production in Weeks</span>
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Our proven 5-phase deployment methodology ensures smooth cloud migration
          </p>
        </motion.div>

        <div className="relative max-w-5xl mx-auto">
          {phases.map((phase, i) => (
            <TimelinePhase key={i} phase={phase} index={i} inView={inView} isLast={i === phases.length - 1} />
          ))}
        </div>
      </div>
    </section>
  );
};

const TimelinePhase = ({ phase, index, inView, isLast }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: index * 0.15, duration: 0.6 }}
      className="relative flex gap-8 pb-16"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Timeline Line */}
      <div className="relative flex flex-col items-center">
        <motion.div
          animate={{
            scale: isHovered ? 1.3 : 1
          }}
          transition={{ duration: 0.3 }}
          className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center shadow-lg z-10"
        >
          <phase.icon className="w-8 h-8 text-white" strokeWidth={2} />
        </motion.div>

        {!isLast && (
          <div className="w-0.5 h-full bg-gradient-to-b from-blue-200 to-purple-200 absolute top-16" />
        )}
      </div>

      {/* Content */}
      <div className="flex-1 pt-2">
        <div className="bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-all duration-300">
          <div className="flex items-start justify-between mb-4">
            <div>
              <span className="text-xs font-semibold tracking-wider text-gray-500 uppercase">
                {phase.phase}
              </span>
              <h3 className="text-2xl md:text-3xl font-semibold text-gray-900 mt-2">
                {phase.title}
              </h3>
            </div>
            <div className="text-right">
              <div className="text-sm font-semibold text-blue-600">{phase.duration}</div>
            </div>
          </div>

          <p className="text-base text-gray-600 leading-relaxed">
            {phase.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

// Projects Showcase - Design 2 (Updated)
const ProjectsShowcase = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [activeProject, setActiveProject] = useState(0);

  const projects = [
    {
      title: "E-Commerce Marketplace",
      category: "Retail & E-Commerce",
      description: "Scalable multi-vendor marketplace handling 1M+ daily transactions with real-time inventory management and payment processing across multiple regions.",
      image: "https://images.unsplash.com/photo-1661956602116-aa6865609028?q=80&w=2064",
      tech: ["EC2 Auto Scaling", "RDS Aurora", "ElastiCache", "S3", "CloudFront"],
      metrics: [
        { label: "Daily Users", value: "500K+" },
        { label: "Transactions/Day", value: "1M+" },
        { label: "Uptime", value: "99.98%" }
      ]
    },
    {
      title: "Healthcare Portal",
      category: "Healthcare & Medical",
      description: "HIPAA-compliant telemedicine platform connecting patients with healthcare providers. Features secure video consultations and encrypted medical records.",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2070",
      tech: ["Lambda", "DynamoDB", "API Gateway", "Cognito", "KMS"],
      metrics: [
        { label: "Active Patients", value: "250K+" },
        { label: "Consultations", value: "50K/month" },
        { label: "Compliance", value: "HIPAA" }
      ]
    },
    {
      title: "IoT Analytics Platform",
      category: "IoT & Analytics",
      description: "Real-time IoT data processing platform analyzing sensor data from 100K+ devices with predictive maintenance and anomaly detection.",
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=2034",
      tech: ["IoT Core", "Kinesis", "Lambda", "Timestream", "QuickSight"],
      metrics: [
        { label: "Devices Connected", value: "100K+" },
        { label: "Events/Second", value: "50K+" },
        { label: "Data Processed", value: "50TB/day" }
      ]
    },
    {
      title: "Video Streaming App",
      category: "Media & Entertainment",
      description: "High-quality video streaming platform delivering 4K content to millions of users globally with adaptive bitrate streaming and offline downloads.",
      image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=2070",
      tech: ["MediaLive", "MediaConvert", "CloudFront", "S3", "Lambda@Edge"],
      metrics: [
        { label: "Concurrent Viewers", value: "2M+" },
        { label: "Video Quality", value: "4K HDR" },
        { label: "Global Reach", value: "150+ Countries" }
      ]
    }
  ];

  return (
    <section className="py-20 md:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          className="text-center mb-16 md:mb-20"
        >
          <motion.p 
            className="text-sm font-semibold tracking-widest text-gray-500 uppercase mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            Success Stories
          </motion.p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Production-Ready
            <span className="block font-light mt-2">AWS Deployments</span>
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Real-world applications built, deployed, and scaled on Amazon Web Services
          </p>
        </motion.div>

        {/* Project Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {projects.map((project, i) => (
            <motion.button
              key={i}
              onClick={() => setActiveProject(i)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-3 rounded-lg font-semibold text-sm transition-all duration-300 ${
                activeProject === i
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {project.category}
            </motion.button>
          ))}
        </motion.div>

        {/* Active Project Display */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProject}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.5 }}
            className="grid lg:grid-cols-2 gap-12 items-center"
          >
            {/* Project Image */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="relative group cursor-pointer overflow-hidden rounded-3xl shadow-2xl"
            >
              <img
                src={projects[activeProject].image}
                alt={projects[activeProject].title}
                className="w-full h-[500px] object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              
              {/* Tech Stack Overlay */}
              <div className="absolute bottom-8 left-8 right-8">
                <div className="flex flex-wrap gap-2">
                  {projects[activeProject].tech.map((tech, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.1 }}
                      className="px-3 py-1.5 bg-white/90 backdrop-blur-sm text-xs font-semibold text-gray-900 rounded-full"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Project Details */}
            <div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <span className="inline-block px-4 py-2 bg-blue-100 text-blue-600 text-xs font-semibold rounded-full mb-6">
                  {projects[activeProject].category}
                </span>

                <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  {projects[activeProject].title}
                </h3>

                <p className="text-base md:text-lg text-gray-600 leading-relaxed mb-8">
                  {projects[activeProject].description}
                </p>

                {/* Metrics Grid */}
                <div className="grid grid-cols-3 gap-6 mb-8">
                  {projects[activeProject].metrics.map((metric, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + i * 0.1 }}
                      className="text-center p-4 bg-white rounded-xl shadow-sm"
                    >
                      <div className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                        {metric.value}
                      </div>
                      <div className="text-xs text-gray-500 font-medium uppercase tracking-wider">
                        {metric.label}
                      </div>
                    </motion.div>
                  ))}
                </div>

                <motion.button
                  whileHover={{ scale: 1.05, x: 5 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-2 text-blue-600 font-semibold text-sm md:text-base hover:gap-3 transition-all duration-300"
                >
                  View Full Case Study
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* All Projects Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-20"
        >
          {projects.map((project, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              onClick={() => setActiveProject(i)}
              className={`relative group cursor-pointer rounded-2xl overflow-hidden shadow-lg transition-all duration-300 ${
                activeProject === i ? 'ring-4 ring-blue-600' : ''
              }`}
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
              
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h4 className="text-lg font-semibold text-white mb-2">
                  {project.title}
                </h4>
                <p className="text-xs text-gray-300 font-medium">
                  {project.category}
                </p>
              </div>

              {activeProject === i && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-4 right-4 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center"
                >
                  <CheckCircle className="w-5 h-5 text-white" />
                </motion.div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const AwsServ = () => {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <TopBar />
      <Navbar />
      <HeroSection />
      <ServicesGrid />
      <DeploymentTimeline />
      <ProjectsShowcase />
      <Footer />
    </div>
  );
};

export default AwsServ;