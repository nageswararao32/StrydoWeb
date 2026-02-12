import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowUpRight, X, ExternalLink, Calendar, Users } from 'lucide-react';

// DESIGN 1: Elegant Minimal Cards with Slide-up Content
export const InnovationsDesign1 = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      title: "E-Commerce Platform",
      category: "Web Development",
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=900&q=80",
      description: "A comprehensive e-commerce solution built with modern microservices architecture, featuring real-time inventory management, AI-powered product recommendations, and seamless payment gateway integration. The platform handles over 100,000 daily transactions with 99.9% uptime, delivering exceptional user experience across all devices.",
      year: "2024",
      team: "12 members"
    },
    {
      title: "Healthcare System",
      category: "ERP Solutions",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900&q=80",
      description: "An enterprise-grade healthcare management system that streamlines patient records, appointment scheduling, and billing operations. The solution integrates with existing medical devices and laboratory systems, ensuring HIPAA compliance while reducing administrative overhead by 40% and improving patient care coordination.",
      year: "2024",
      team: "15 members"
    },
    {
      title: "Fitness App",
      category: "Mobile Development",
      image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=900&q=80",
      description: "A next-generation fitness application that combines personalized workout plans, nutrition tracking, and social features. Leveraging machine learning algorithms, the app adapts to user progress and provides real-time form correction using computer vision. With over 500,000 active users, it maintains a 4.8-star rating across app stores.",
      year: "2023",
      team: "8 members"
    },
    {
      title: "Smart Home",
      category: "IoT Solutions",
      image: "https://images.unsplash.com/photo-1558002038-1055907df827?w=900&q=80",
      description: "An intelligent home automation ecosystem that connects and controls smart devices through a unified platform. The system uses advanced IoT protocols to ensure secure communication, energy optimization, and predictive maintenance. It has successfully reduced energy consumption by 35% across 10,000+ installations while enhancing home security.",
      year: "2024",
      team: "10 members"
    },
    {
      title: "Cloud Migration",
      category: "AWS Services",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=900&q=80",
      description: "A large-scale cloud migration project that transformed legacy infrastructure to AWS cloud architecture. The initiative involved containerizing 200+ applications, implementing auto-scaling capabilities, and establishing robust disaster recovery protocols. The migration resulted in 60% cost reduction and 10x improvement in deployment speed.",
      year: "2023",
      team: "20 members"
    },
    {
      title: "Marketing Campaign",
      category: "Digital Marketing",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&q=80",
      description: "A data-driven digital marketing campaign that leveraged multi-channel strategies including SEO, social media, and programmatic advertising. Through advanced analytics and A/B testing, the campaign achieved a 300% ROI, generated 2 million impressions, and increased brand awareness by 150% within six months.",
      year: "2024",
      team: "6 members"
    }
  ];

  return (
    <>
      <section className="py-20 md:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="mb-16 md:mb-24 text-center"
          >
            <motion.div 
              className="inline-block mb-4 px-4 py-1.5 bg-white border border-gray-200"
              style={{ letterSpacing: '0.1em' }}
            >
              <span className="text-xs font-semibold text-gray-900 uppercase">Portfolio</span>
            </motion.div>
            
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-light text-gray-900 mb-6 leading-none">
              Our Innovations
            </h2>
            
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Discover our latest projects showcasing cutting-edge solutions across industries.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {projects.map((project, i) => (
              <ProjectCard1
                key={i}
                project={project}
                delay={i * 0.1}
                inView={inView}
                onClick={() => setSelectedProject(project)}
              />
            ))}
          </div>
        </div>
      </section>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  );
};

const ProjectCard1 = ({ project, delay, inView, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.5 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onClick={onClick}
      className="group relative bg-white border border-gray-200 overflow-hidden cursor-pointer"
      style={{
        boxShadow: isHovered 
          ? '0 20px 60px -12px rgba(0,0,0,0.15)' 
          : '0 1px 3px rgba(0,0,0,0.05)'
      }}
    >
      {/* Image Section */}
      <div className="relative h-64 overflow-hidden bg-gray-100">
        <motion.div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${project.image})` }}
          animate={{
            scale: isHovered ? 1.08 : 1,
          }}
          transition={{ duration: 0.7 }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/60" />
        
        {/* Category Badge */}
        <motion.div
          className="absolute top-6 left-6 px-3 py-1 bg-white"
          animate={{
            y: isHovered ? -4 : 0,
          }}
          transition={{ duration: 0.3 }}
        >
          <span className="text-xs font-medium text-gray-900">{project.category}</span>
        </motion.div>

        {/* Hover Icon */}
        <motion.div
          className="absolute top-6 right-6 w-10 h-10 bg-white flex items-center justify-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{
            opacity: isHovered ? 1 : 0,
            scale: isHovered ? 1 : 0.8,
          }}
          transition={{ duration: 0.3 }}
        >
          <ArrowUpRight className="w-5 h-5 text-gray-900" strokeWidth={2} />
        </motion.div>
      </div>

      {/* Content Section */}
      <div className="p-6 md:p-8">
        <h3 className="text-2xl md:text-3xl font-light text-gray-900 mb-4 leading-tight">
          {project.title}
        </h3>

        {/* Meta Info */}
        <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <span>{project.year}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4" />
            <span>{project.team}</span>
          </div>
        </div>

        {/* CTA */}
        <motion.div
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-900"
          animate={{
            x: isHovered ? 8 : 0,
          }}
          transition={{ duration: 0.3 }}
        >
          <span>View Project</span>
          <ArrowUpRight className="w-4 h-4" strokeWidth={2} />
        </motion.div>
      </div>

      {/* Bottom Accent */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-1 bg-gray-900"
        animate={{
          scaleX: isHovered ? 1 : 0,
        }}
        transition={{ duration: 0.4 }}
        style={{ originX: 0 }}
      />
    </motion.div>
  );
};

// DESIGN 2: Asymmetric Grid with Split Content Layout
export const InnovationsDesign2 = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      title: "E-Commerce Platform",
      category: "Web Development",
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=900&q=80",
      description: "A comprehensive e-commerce solution built with modern microservices architecture, featuring real-time inventory management, AI-powered product recommendations, and seamless payment gateway integration. The platform handles over 100,000 daily transactions with 99.9% uptime, delivering exceptional user experience across all devices.",
      year: "2024",
      team: "12 members"
    },
    {
      title: "Healthcare System",
      category: "ERP Solutions",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900&q=80",
      description: "An enterprise-grade healthcare management system that streamlines patient records, appointment scheduling, and billing operations. The solution integrates with existing medical devices and laboratory systems, ensuring HIPAA compliance while reducing administrative overhead by 40% and improving patient care coordination.",
      year: "2024",
      team: "15 members"
    },
    {
      title: "Fitness App",
      category: "Mobile Development",
      image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=900&q=80",
      description: "A next-generation fitness application that combines personalized workout plans, nutrition tracking, and social features. Leveraging machine learning algorithms, the app adapts to user progress and provides real-time form correction using computer vision. With over 500,000 active users, it maintains a 4.8-star rating across app stores.",
      year: "2023",
      team: "8 members"
    },
    {
      title: "Smart Home",
      category: "IoT Solutions",
      image: "https://images.unsplash.com/photo-1558002038-1055907df827?w=900&q=80",
      description: "An intelligent home automation ecosystem that connects and controls smart devices through a unified platform. The system uses advanced IoT protocols to ensure secure communication, energy optimization, and predictive maintenance. It has successfully reduced energy consumption by 35% across 10,000+ installations while enhancing home security.",
      year: "2024",
      team: "10 members"
    },
    {
      title: "Cloud Migration",
      category: "AWS Services",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=900&q=80",
      description: "A large-scale cloud migration project that transformed legacy infrastructure to AWS cloud architecture. The initiative involved containerizing 200+ applications, implementing auto-scaling capabilities, and establishing robust disaster recovery protocols. The migration resulted in 60% cost reduction and 10x improvement in deployment speed.",
      year: "2023",
      team: "20 members"
    },
    {
      title: "Marketing Campaign",
      category: "Digital Marketing",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&q=80",
      description: "A data-driven digital marketing campaign that leveraged multi-channel strategies including SEO, social media, and programmatic advertising. Through advanced analytics and A/B testing, the campaign achieved a 300% ROI, generated 2 million impressions, and increased brand awareness by 150% within six months.",
      year: "2024",
      team: "6 members"
    }
  ];

  return (
    <>
      <section className="py-20 md:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="mb-16 md:mb-20"
          >
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
              <div>
                <p className="text-sm font-semibold tracking-wider text-gray-500 uppercase mb-4" style={{ letterSpacing: '0.15em' }}>
                  Portfolio
                </p>
                <h2 className="text-5xl md:text-6xl lg:text-7xl font-light text-gray-900 leading-none">
                  Featured
                  <span className="block font-medium mt-2">Projects</span>
                </h2>
              </div>
              <p className="text-base md:text-lg text-gray-600 max-w-md leading-relaxed">
                Transformative solutions that redefine industry standards.
              </p>
            </div>
          </motion.div>

          <div className="space-y-6 md:space-y-8">
            {projects.map((project, i) => (
              <ProjectCard2
                key={i}
                project={project}
                delay={i * 0.1}
                inView={inView}
                onClick={() => setSelectedProject(project)}
              />
            ))}
          </div>
        </div>
      </section>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  );
};

const ProjectCard2 = ({ project, delay, inView, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay, duration: 0.5 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onClick={onClick}
      className="group relative bg-white border border-gray-200 overflow-hidden cursor-pointer"
      style={{
        boxShadow: isHovered 
          ? '0 20px 60px rgba(0,0,0,0.12)' 
          : '0 1px 3px rgba(0,0,0,0.05)'
      }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[280px]">
        {/* Content Section */}
        <div className="lg:col-span-5 p-8 md:p-12 flex flex-col justify-center">
          <motion.div
            className="inline-block px-3 py-1 bg-gray-100 mb-4 self-start"
            animate={{
              backgroundColor: isHovered ? '#111827' : '#f3f4f6',
            }}
            transition={{ duration: 0.3 }}
          >
            <motion.span
              className="text-xs font-medium uppercase tracking-wider"
              animate={{
                color: isHovered ? '#ffffff' : '#4b5563',
              }}
              transition={{ duration: 0.3 }}
            >
              {project.category}
            </motion.span>
          </motion.div>

          <h3 className="text-3xl md:text-4xl font-light text-gray-900 mb-4 leading-tight">
            {project.title}
          </h3>

          <div className="flex items-center gap-6 text-sm text-gray-500 mb-6">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>{project.year}</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              <span>{project.team}</span>
            </div>
          </div>

          <motion.div
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-900"
            animate={{
              x: isHovered ? 12 : 0,
            }}
            transition={{ duration: 0.3 }}
          >
            <span>Explore Project</span>
            <ArrowUpRight className="w-5 h-5" strokeWidth={2} />
          </motion.div>
        </div>

        {/* Image Section */}
        <div className="lg:col-span-7 relative h-64 lg:h-auto overflow-hidden bg-gray-100">
          <motion.div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${project.image})` }}
            animate={{
              scale: isHovered ? 1.08 : 1,
            }}
            transition={{ duration: 0.8 }}
          />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-white/10 lg:to-white/30" />
        </div>
      </div>

      {/* Left Accent Line */}
      <motion.div
        className="absolute left-0 top-0 bottom-0 w-1 bg-gray-900"
        animate={{
          scaleY: isHovered ? 1 : 0,
        }}
        transition={{ duration: 0.4 }}
        style={{ originY: 0.5 }}
      />
    </motion.div>
  );
};

// DESIGN 3: Compact Grid with Overlay Reveal
export const InnovationsDesign3 = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      title: "E-Commerce Platform",
      category: "Web Development",
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=900&q=80",
      description: "A comprehensive e-commerce solution built with modern microservices architecture, featuring real-time inventory management, AI-powered product recommendations, and seamless payment gateway integration. The platform handles over 100,000 daily transactions with 99.9% uptime, delivering exceptional user experience across all devices.",
      year: "2024",
      team: "12 members"
    },
    {
      title: "Healthcare System",
      category: "ERP Solutions",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900&q=80",
      description: "An enterprise-grade healthcare management system that streamlines patient records, appointment scheduling, and billing operations. The solution integrates with existing medical devices and laboratory systems, ensuring HIPAA compliance while reducing administrative overhead by 40% and improving patient care coordination.",
      year: "2024",
      team: "15 members"
    },
    {
      title: "Fitness App",
      category: "Mobile Development",
      image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=900&q=80",
      description: "A next-generation fitness application that combines personalized workout plans, nutrition tracking, and social features. Leveraging machine learning algorithms, the app adapts to user progress and provides real-time form correction using computer vision. With over 500,000 active users, it maintains a 4.8-star rating across app stores.",
      year: "2023",
      team: "8 members"
    },
    {
      title: "Smart Home",
      category: "IoT Solutions",
      image: "https://images.unsplash.com/photo-1558002038-1055907df827?w=900&q=80",
      description: "An intelligent home automation ecosystem that connects and controls smart devices through a unified platform. The system uses advanced IoT protocols to ensure secure communication, energy optimization, and predictive maintenance. It has successfully reduced energy consumption by 35% across 10,000+ installations while enhancing home security.",
      year: "2024",
      team: "10 members"
    },
    {
      title: "Cloud Migration",
      category: "AWS Services",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=900&q=80",
      description: "A large-scale cloud migration project that transformed legacy infrastructure to AWS cloud architecture. The initiative involved containerizing 200+ applications, implementing auto-scaling capabilities, and establishing robust disaster recovery protocols. The migration resulted in 60% cost reduction and 10x improvement in deployment speed.",
      year: "2023",
      team: "20 members"
    },
    {
      title: "Marketing Campaign",
      category: "Digital Marketing",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&q=80",
      description: "A data-driven digital marketing campaign that leveraged multi-channel strategies including SEO, social media, and programmatic advertising. Through advanced analytics and A/B testing, the campaign achieved a 300% ROI, generated 2 million impressions, and increased brand awareness by 150% within six months.",
      year: "2024",
      team: "6 members"
    }
  ];

  return (
    <>
      <section className="py-2 md:py-3 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="mb-16 md:mb-20"
          >
            <motion.div className="inline-flex items-center gap-3 mb-6">
              <div className="w-12 h-px bg-gray-900" />
              <span className="text-xs font-semibold text-gray-900 uppercase tracking-wider">
                Portfolio
              </span>
            </motion.div>
            
            <div className="max-w-4xl">
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-light text-gray-900 mb-6 leading-tight">
                Recent
                <span className="block font-medium mt-1">Innovations</span>
              </h2>
              
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                A showcase of groundbreaking projects that demonstrate our technical excellence and creative vision.
              </p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {projects.map((project, i) => (
              <ProjectCard3
                key={i}
                project={project}
                delay={i * 0.08}
                inView={inView}
                onClick={() => setSelectedProject(project)}
              />
            ))}
          </div>
        </div>
      </section>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  );
};

const ProjectCard3 = ({ project, delay, inView, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ delay, duration: 0.5 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onClick={onClick}
      className="group relative h-96 overflow-hidden bg-white border border-gray-200 cursor-pointer"
      style={{
        boxShadow: isHovered 
          ? '0 20px 60px rgba(0,0,0,0.15)' 
          : '0 1px 3px rgba(0,0,0,0.05)'
      }}
    >
      {/* Background Image */}
      <motion.div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${project.image})` }}
        animate={{
          scale: isHovered ? 1.1 : 1,
        }}
        transition={{ duration: 0.8 }}
      />

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/40 to-black/80" />
      
      <motion.div
        className="absolute inset-0 bg-gray-900"
        animate={{
          opacity: isHovered ? 0.85 : 0,
        }}
        transition={{ duration: 0.4 }}
      />

      {/* Content */}
      <div className="relative h-full p-6 md:p-8 flex flex-col justify-between">
        {/* Top Section */}
        <div>
          <motion.div
            className="inline-block px-3 py-1 bg-white/10 backdrop-blur-sm border border-white/20"
            animate={{
              y: isHovered ? -4 : 0,
            }}
            transition={{ duration: 0.3 }}
          >
            <span className="text-xs font-medium text-white">{project.category}</span>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <div>
          <motion.h3
            className="text-2xl md:text-3xl font-light text-white mb-4 leading-tight"
            animate={{
              y: isHovered ? -8 : 0,
            }}
            transition={{ duration: 0.3 }}
          >
            {project.title}
          </motion.h3>

          {/* Meta Info - Appears on Hover */}
          <motion.div
            className="flex items-center gap-4 text-sm text-white/80 mb-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{
              opacity: isHovered ? 1 : 0,
              y: isHovered ? 0 : 10,
            }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>{project.year}</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              <span>{project.team}</span>
            </div>
          </motion.div>

          {/* CTA Button - Appears on Hover */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{
              opacity: isHovered ? 1 : 0,
              y: isHovered ? 0 : 10,
            }}
            transition={{ duration: 0.3, delay: 0.15 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white text-gray-900">
              <span className="text-sm font-medium">View Details</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={2} />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Corner Accent */}
      <motion.div
        className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-white/30"
        animate={{
          opacity: isHovered ? 1 : 0,
          scale: isHovered ? 1 : 0.8,
        }}
        transition={{ duration: 0.3 }}
        style={{ originX: 1, originY: 0 }}
      />
    </motion.div>
  );
};

// Shared Project Modal Component
const ProjectModal = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white shadow-2xl"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 z-10 w-10 h-10 bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-100 transition-colors"
          >
            <X className="w-5 h-5 text-gray-900" strokeWidth={2} />
          </button>

          {/* Image Header */}
          <div className="relative h-64 md:h-96 overflow-hidden bg-gray-100">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${project.image})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/60" />
            
            <div className="absolute bottom-8 left-8">
              <div className="inline-block px-3 py-1 bg-white mb-4">
                <span className="text-xs font-medium text-gray-900">{project.category}</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-light text-white leading-tight">
                {project.title}
              </h2>
            </div>
          </div>

          {/* Content */}
          <div className="p-8 md:p-12">
            <div className="flex items-center gap-8 text-sm text-gray-500 mb-8 pb-8 border-b border-gray-200">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                <span className="font-medium">Year: {project.year}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                <span className="font-medium">Team: {project.team}</span>
              </div>
            </div>

            <div className="prose prose-lg max-w-none">
              <p className="text-base md:text-lg text-gray-700 leading-relaxed">
                {project.description}
              </p>
            </div>

            <div className="mt-10 flex gap-4">
              <button className="px-6 py-3 bg-gray-900 text-white font-medium hover:bg-gray-800 transition-colors flex items-center gap-2">
                <ExternalLink className="w-5 h-5" />
                <span>Visit Project</span>
              </button>
              <button 
                onClick={onClose}
                className="px-6 py-3 border border-gray-300 text-gray-900 font-medium hover:bg-gray-50 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

// Export all designs
export default InnovationsDesign3;