import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Footer } from './FeaturesSection';

import { 
  ChevronDown, Code, Smartphone, TrendingUp, Cloud, Server, Database, Cpu, Globe, Boxes,
  Shield, Zap, Users, Award, Star, ArrowRight, CheckCircle, Target, Clock, ThumbsUp, 
  Lightbulb, ExternalLink, Sparkles, Rocket, Heart, Briefcase, Layout, BarChart3,
  Lock, Layers, GitBranch, Monitor, Wifi, Settings, Brain, Activity, ShieldCheck, 
  Phone, Mail, FileCode, Package, Workflow, BookOpen, LineChart, ShoppingCart,
  HeartPulse, Wrench, ChevronRight, Eye,
  LampDesk,
  Proportions,
  Code2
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

// Hero Section
const HeroSection = () => {
  const [heroRef, heroInView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section ref={heroRef} className="relative min-h-[92vh] flex items-center pt-28 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <motion.div 
          className="absolute inset-0 bg-cover bg-center"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          style={{ 
            backgroundImage: "url('https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1920&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/95 via-gray-900/90 to-gray-900/85" />
        
        {/* Floating Code Elements */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-white/5 font-mono text-xs"
            initial={{ 
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000), 
              y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800),
              opacity: 0 
            }}
            animate={{ 
              y: [null, Math.random() * -200 - 100],
              opacity: [0, 0.3, 0]
            }}
            transition={{ 
              duration: Math.random() * 4 + 3,
              repeat: Infinity,
              delay: Math.random() * 3
            }}
          >
            {'</>'}
          </motion.div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          <motion.div 
            className="inline-flex items-center mt-4 gap-2 mb-6 px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20"
            initial={{ opacity: 0, y: 20 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ letterSpacing: '0.15em' }}
          >
            <Code className="w-4 h-4 text-white" strokeWidth={2} />
            <span className="text-xs font-semibold text-white uppercase">
              Web Development Services
            </span>
          </motion.div>

          <motion.h1 
            className="text-5xl md:text-6xl  lg:text-7xl font-light text-white mb-6 leading-none"
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Experience Your Own
            <motion.span 
              className="block font-medium mt-3"
              initial={{ opacity: 0, x: -30 }}
              animate={heroInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              Software Made for Your Brand
            </motion.span>
          </motion.h1>

          <motion.p 
            className="text-lg md:text-xl text-white/90 leading-relaxed mb-12 max-w-3xl"
            initial={{ opacity: 0, y: 20 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            It takes more than a good UI to provide a fantastic client experience. Research, planning, development, testing, and continuous improvement are all part of our process.
          </motion.p>

          <motion.div 
            className="flex flex-wrap gap-4 mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 bg-white text-gray-900 font-medium flex items-center gap-2 hover:bg-gray-100 transition-all shadow-lg"
            >
              <span>Start Your Project</span>
              <ArrowRight className="w-5 h-5" strokeWidth={2} />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white font-medium hover:bg-white/20 transition-all flex items-center gap-2"
            >
              <Eye className="w-5 h-5" strokeWidth={2} />
              <span>View Portfolio</span>
            </motion.button>
          </motion.div>

          {/* Stats */}
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-8 border-t border-white/20"
            initial={{ opacity: 0, y: 20 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            {[
              { label: 'Projects Delivered', value: '500+' },
              { label: 'Happy Clients', value: '250+' },
              { label: 'Technologies', value: '20+' },
              { label: 'Team Members', value: '50+' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={heroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.9 + index * 0.1 }}
              >
                <p className="text-3xl font-medium text-white mb-1">{stat.value}</p>
                <p className="text-xs text-white/70 uppercase tracking-wide font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ChevronDown className="w-6 h-6 text-white/60" strokeWidth={2} />
      </motion.div>
    </section>
  );
};

// Technologies Section
const TechnologiesSection = () => {
  const [sectionRef, sectionInView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const technologies = [
    {
      category: 'Programming Languages',
      icon: Code,
      techs: [
        { name: 'Java', icon: FileCode },
        { name: 'Python', icon: FileCode },
        { name: 'JavaScript', icon: FileCode }
      ],
      color: 'bg-gray-900'
    },
    {
      category: 'Advanced Technologies',
      icon: Brain,
      techs: [
        { name: 'AI/ML', icon: Brain },
        { name: 'Deep Learning', icon: Activity },
        { name: 'Generative AI', icon: Sparkles },
        { name: 'Blockchain', icon: Lock }
      ],
      color: 'bg-gray-900'
    },
    {
      category: 'Infrastructure & Security',
      icon: Shield,
      techs: [
        { name: 'Cloud Computing', icon: Cloud },
        { name: 'Data Mining', icon: Database },
        { name: 'Network Security', icon: ShieldCheck },
        { name: 'Cyber Security', icon: Shield }
      ],
      color: 'bg-gray-900'
    },
    {
      category: 'Frameworks & Tools',
      icon: Layers,
      techs: [
        { name: 'React.js', icon: Code },
        { name: 'Streamlit', icon: BarChart3 },
        { name: 'Flask', icon: Server },
        { name: 'Django', icon: Server },
        { name: 'Spring Boot', icon: Zap }
      ],
      color: 'bg-gray-900'
    },
    {
      category: 'Databases & Cloud',
      icon: Database,
      techs: [
        { name: 'MongoDB', icon: Database },
        { name: 'MySQL', icon: Database },
        { name: 'AWS S3', icon: Cloud }
      ],
      color: 'bg-gray-900'
    },
    {
      category: 'Mobile & Web',
      icon: Smartphone,
      techs: [{ name: 'Progressive Web Apps', icon: LampDesk },
        { name: 'Responsive Design', icon: Proportions },
        { name: 'Cross-Platform', icon: Code2 }],
      color: 'bg-gray-900'
    }
  ];

  return (
    <section ref={sectionRef} className="py-5 md:py-8 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={sectionInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.div 
            className="inline-block mb-6 px-4 py-2 bg-gray-50 border border-gray-200"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={sectionInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ letterSpacing: '0.15em' }}
          >
            <span className="text-xs font-semibold text-gray-900 uppercase">Our Tech Stack</span>
          </motion.div>
          
          <motion.h2 
            className="text-4xl md:text-5xl lg:text-6xl font-light text-gray-900 mb-6 leading-none"
            initial={{ opacity: 0, y: 20 }}
            animate={sectionInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Technologies We
            <span className="block font-medium mt-2">Master</span>
          </motion.h2>
          
          <motion.p 
            className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={sectionInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Leveraging cutting-edge technologies to build scalable, secure, and innovative solutions.
          </motion.p>
        </motion.div>

        {/* Technologies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {technologies.map((tech, index) => (
            <TechnologyCard key={index} tech={tech} index={index} sectionInView={sectionInView} />
          ))}
        </div>
      </div>
    </section>
  );
};

const TechnologyCard = ({ tech, index, sectionInView }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });
  const [isHovered, setIsHovered] = useState(false);
  const Icon = tech.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="bg-white border-2 border-gray-200 p-8 relative overflow-hidden group"
      style={{
        boxShadow: isHovered ? '0 20px 60px rgba(0,0,0,0.12)' : '0 2px 8px rgba(0,0,0,0.04)'
      }}
    >
      {/* Accent Line */}
      <motion.div
        className="absolute top-0 left-0 w-full h-1 bg-gray-900"
        animate={{
          scaleX: isHovered ? 1 : 0
        }}
        transition={{ duration: 0.4 }}
        style={{ originX: 0 }}
      />

      {/* Icon */}
      <motion.div 
        className="w-16 h-16 bg-gray-900 flex items-center justify-center mb-6"
        animate={{
          scale: isHovered ? 1.1 : 1,
          rotate: isHovered ? 5 : 0
        }}
        transition={{ duration: 0.3 }}
      >
        <Icon className="w-8 h-8 text-white" strokeWidth={1.5} />
      </motion.div>

      {/* Category */}
      <h3 className="text-xl md:text-2xl font-light text-gray-900 mb-6 leading-tight">
        {tech.category}
      </h3>

      {/* Technologies List */}
      <div className="space-y-3">
        {tech.techs.map((item, i) => {
          const ItemIcon = item.icon;
          return (
            <motion.div
              key={i}
              className="flex items-center gap-3"
              initial={{ opacity: 0, x: -10 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.05 }}
            >
              <div className="w-8 h-8 bg-gray-50 flex items-center justify-center flex-shrink-0">
                <ItemIcon className="w-4 h-4 text-gray-900" strokeWidth={1.5} />
              </div>
              <span className="text-sm md:text-base text-gray-700 font-medium">{item.name}</span>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

// Process Section
const ProcessSection = () => {
  const [sectionRef, sectionInView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section ref={sectionRef} className="py-5 md:py-8 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={sectionInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <motion.div 
              className="inline-block mb-6 px-4 py-2 bg-white border border-gray-200"
              style={{ letterSpacing: '0.15em' }}
            >
              <span className="text-xs font-semibold text-gray-900 uppercase">Our Approach</span>
            </motion.div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-gray-900 mb-6 leading-tight">
              Advanced Analytics
              <span className="block font-medium mt-2">Easy to Understand for Sales</span>
            </h2>

            <p className="text-base md:text-lg text-gray-600 mb-8 leading-relaxed">
              A great product is effortless and focused. Aligning your business objectives with customer satisfaction allows us to deliver great products.
            </p>

            <div className="space-y-4">
              {[
                'Customer-centric design approach',
                'Data-driven decision making',
                'Scalable architecture planning',
                'Continuous optimization'
              ].map((item, index) => (
                <motion.div
                  key={index}
                  className="flex items-center gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={sectionInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  <CheckCircle className="w-5 h-5 text-gray-900 flex-shrink-0" strokeWidth={2} />
                  <span className="text-sm md:text-base text-gray-700 font-medium">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={sectionInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative h-[500px] overflow-hidden">
              <img 
                src="https://media.istockphoto.com/id/1388683499/vector/dashboard-user-admin-panel-template-design-infographic-dashboard-template-with-flat-design.jpg?s=612x612&w=0&k=20&c=YHZVRt2ZS59kDkJ3k95VRYCDGP-zLVchhvBn_0Xf2bk="
                alt="Analytics Dashboard"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/40 to-transparent" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Projects Section
const ProjectsSection = () => {
  const [sectionRef, sectionInView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const projects = [
    {
      title: 'Local Service Connect',
      category: 'Java Application',
      description: 'A comprehensive platform connecting users with local service providers including plumbers, mechanics, electricians, and other essential services. Features real-time booking, ratings, and secure payment integration.',
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80',
      icon: Wrench,
      tags: ['Java', 'Spring Boot', 'MySQL', 'REST API'],
      color: 'from-blue-600 to-cyan-600'
    },
    {
      title: 'Heart Disease Prediction',
      category: 'Python ML Application',
      description: 'Advanced machine learning model for early detection of heart disease using patient data. Implements multiple algorithms including Random Forest and Neural Networks for accurate predictions.',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80',
      icon: HeartPulse,
      tags: ['Python', 'TensorFlow', 'Flask', 'ML'],
      color: 'from-red-600 to-pink-600'
    },
    {
      title: 'Smart E-Commerce Platform',
      category: 'Full Stack Application',
      description: 'Feature-rich e-commerce solution with AI-powered product recommendations, inventory management, and seamless checkout experience. Supports multiple payment gateways and real-time order tracking.',
      image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80',
      icon: ShoppingCart,
      tags: ['React.js', 'Node.js', 'MongoDB', 'AWS'],
      color: 'from-purple-600 to-indigo-600'
    },
    {
      title: 'HealthCare Management System',
      category: 'Healthcare Application',
      description: 'Comprehensive healthcare platform for patient management, appointment scheduling, electronic health records, and telemedicine consultations. HIPAA compliant with end-to-end encryption.',
      image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80',
      icon: Activity,
      tags: ['Django', 'PostgreSQL', 'WebRTC', 'Docker'],
      color: 'from-green-600 to-teal-600'
    },
    {
      title: 'Financial Analytics Dashboard',
      category: 'Data Visualization',
      description: 'Real-time financial analytics platform with interactive charts, predictive modeling, and automated reporting. Integrates with multiple data sources for comprehensive insights.',
      image: 'https://media.istockphoto.com/id/1315918172/vector/dashboard-ui-ux-kit-great-design-for-any-site-purposes-business-infographic-template-vector.jpg?s=612x612&w=0&k=20&c=mjC2rjp5dM-s-AdfQWcNMUciGTRSQgeFjlbxFk9b2L4=',
      icon: LineChart,
      tags: ['Streamlit', 'Pandas', 'Plotly', 'Python'],
      color: 'from-orange-600 to-amber-600'
    }
  ];

  return (
    <section ref={sectionRef} className="py-5 md:py-8 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={sectionInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.div 
            className="inline-block mb-6 px-4 py-2 bg-gray-50 border border-gray-200"
            style={{ letterSpacing: '0.15em' }}
          >
            <span className="text-xs font-semibold text-gray-900 uppercase">Portfolio</span>
          </motion.div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-gray-900 mb-6 leading-none">
            Featured
            <span className="block font-medium mt-2">Projects</span>
          </h2>
          
          <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Showcasing our expertise through real-world applications that solve complex business challenges.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="space-y-12">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ProjectCard = ({ project, index }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });
  const [isHovered, setIsHovered] = useState(false);
  const Icon = project.icon;
  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center ${
        isEven ? '' : 'lg:grid-flow-dense'
      }`}
    >
      {/* Image Section */}
      <div className={`relative ${isEven ? '' : 'lg:col-start-2'}`}>
        <div className="relative h-[400px] overflow-hidden border-2 border-gray-200">
          <motion.div
            className="absolute inset-0"
            animate={{
              scale: isHovered ? 1.1 : 1
            }}
            transition={{ duration: 0.6 }}
          >
            <img 
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gray-900/40" />
          </motion.div>

          {/* Overlay Icon */}
          <motion.div
            className="absolute top-8 left-8 w-16 h-16 bg-white flex items-center justify-center shadow-xl z-10"
            animate={{
              scale: isHovered ? 1.1 : 1,
              rotate: isHovered ? 360 : 0
            }}
            transition={{ duration: 0.6 }}
          >
            <Icon className="w-8 h-8 text-gray-900" strokeWidth={1.5} />
          </motion.div>

          {/* Tags */}
          <div className="absolute bottom-6 left-6 right-6 flex flex-wrap gap-2 z-10">
            {project.tags.map((tag, i) => (
              <motion.span
                key={i}
                className="px-3 py-1 bg-white text-gray-900 text-xs font-semibold uppercase tracking-wide"
                initial={{ opacity: 0, y: 10 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.05 }}
              >
                {tag}
              </motion.span>
            ))}
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className={isEven ? '' : 'lg:col-start-1'}>
        <motion.div
          initial={{ opacity: 0, x: isEven ? -30 : 30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <div className="inline-block mb-4 px-4 py-1.5 bg-gray-900">
            <span className="text-xs font-semibold text-white uppercase tracking-wide">
              {project.category}
            </span>
          </div>

          <h3 className="text-3xl md:text-4xl font-light text-gray-900 mb-4 leading-tight">
            {project.title}
          </h3>

          <p className="text-base md:text-lg text-gray-600 mb-8 leading-relaxed">
            {project.description}
          </p>

          <div className="flex gap-4">
            <motion.button
              whileHover={{ scale: 1.05, x: 8 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-gray-900 text-white font-medium hover:bg-gray-800 transition-colors flex items-center gap-2 group"
            >
              <span>View Project</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" strokeWidth={2} />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 border-2 border-gray-900 text-gray-900 font-medium hover:bg-gray-50 transition-colors flex items-center gap-2"
            >
              <ExternalLink className="w-4 h-4" strokeWidth={2} />
              <span>Live Demo</span>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

// CTA Section
const CTASection = () => {
  const [sectionRef, sectionInView] = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <section ref={sectionRef} className="py-20 md:py-32 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={sectionInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="bg-gray-900 p-12 md:p-16 lg:p-20 text-white relative overflow-hidden"
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute inset-0" style={{
              backgroundImage: `
                linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)
              `,
              backgroundSize: '40px 40px'
            }} />
          </div>

          <div className="relative z-10 text-center max-w-4xl mx-auto">
            <motion.div 
              className="inline-block mb-6 px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20"
              style={{ letterSpacing: '0.15em' }}
            >
              <span className="text-xs font-semibold text-white uppercase">Let's Work Together</span>
            </motion.div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-light mb-6 leading-tight">
              Ready to Build Your
              <span className="block font-medium mt-2">Next Project?</span>
            </h2>
            
            <p className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed">
              Let's transform your vision into reality with our expert development team and cutting-edge technology solutions.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-white text-gray-900 font-medium flex items-center gap-3 shadow-lg"
              >
                <span>Get Started</span>
                <Rocket className="w-5 h-5" strokeWidth={2} />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 border-2 border-white text-white font-medium hover:bg-white/10 transition-colors flex items-center gap-2"
              >
                <Phone className="w-5 h-5" strokeWidth={2} />
                <span>Schedule Call</span>
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Main Component
const WebDev = () => {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <TopBar />
      <Navbar />

      <HeroSection />
      <TechnologiesSection />
      <ProcessSection />
      <ProjectsSection />
      <CTASection />

      <Footer />
    </div>
  );
};

export default WebDev;