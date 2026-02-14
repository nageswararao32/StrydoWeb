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
  Lock, Layers, GitBranch, Monitor, Wifi, Settings, Brain, Activity, ShieldCheck, Smartphone as MobileIcon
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
                  className={`text-xs font-medium tracking-wide transition-all duration-300 ${hoveredIndex === i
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

// Hero Section (No changes)
const HeroSection = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <div className="relative min-h-[600px] lg:min-h-[700px] flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=2000)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/95 via-gray-900/85 to-gray-900/75" />
      </div>

      <div className="relative h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 pt-20 md:pt-20 sm:px-6 lg:px-8 w-full">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-sm font-semibold tracking-wider text-gray-300 uppercase mb-6"
              style={{ letterSpacing: '0.15em',marginTop:"90px" }}
            >
              Mobile App Development
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-4xl md:text-5xl lg:text-6xl font-light text-white leading-tight mb-6"
            >
              Transform Your Ideas Into
              <span className="block font-semibold mt-2">Powerful Mobile Apps</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-base md:text-lg text-gray-300 mb-8 leading-relaxed max-w-2xl"
            >
              Expert Android & iOS development services that bring your vision to life. 
              From concept to deployment, we create scalable, user-centric mobile applications 
              that drive business growth and engage your audience.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white text-gray-900 text-sm font-medium tracking-wide hover:bg-gray-100 transition-colors flex items-center gap-2"
              >
                Get Started
                <ArrowRight className="w-4 h-4" strokeWidth={2} />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 border border-white text-white text-sm font-medium tracking-wide hover:bg-white hover:text-gray-900 transition-colors"
              >
                View Portfolio
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="grid grid-cols-3 gap-8 mt-16 pt-12 border-t border-gray-700"
            >
              <div>
                <div className="text-3xl md:text-4xl font-light text-white mb-1">500+</div>
                <div className="text-xs font-medium tracking-wider text-gray-400 uppercase">
                  Apps Delivered
                </div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-light text-white mb-1">98%</div>
                <div className="text-xs font-medium tracking-wider text-gray-400 uppercase">
                  Client Satisfaction
                </div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-light text-white mb-1">10M+</div>
                <div className="text-xs font-medium tracking-wider text-gray-400 uppercase">
                  Active Users
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="text-white"
        >
          <ChevronDown className="w-6 h-6" strokeWidth={1.5} />
        </motion.div>
      </motion.div>
    </div>
  );
};

// REDESIGNED: Development Lifecycle - Accordion with Animated Progress Flow
const DevelopmentLifecycle = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [expandedPhase, setExpandedPhase] = useState(null);
  const [activeStage, setActiveStage] = useState(0);

  const phases = [
    {
      title: "Translating vision into strategy",
      items: ["Product Strategy", "Roadmap", "Concept", "Scoping"],
      icon: Target,
      color: "from-blue-500 to-blue-700"
    },
    {
      title: "Creating engaging user experience",
      items: ["User Experience", "Wireframing", "Prototyping", "UI Design"],
      icon: Layout,
      color: "from-purple-500 to-purple-700"
    },
    {
      title: "Creating mobile application",
      items: ["API Development", "Integration", "Database Design", "Frontend Development"],
      icon: Code,
      color: "from-orange-500 to-orange-700"
    }
  ];

  const stages = [
    {
      title: "Idealization & Planning",
      description: "Our mobile app development team begins by learning about your project's concept and goals. We will produce a design for each page that has a seamless flow after establishing a unique plan and extensive insights into the landscape of app development.",
      icon: Lightbulb,
      step: "01"
    },
    {
      title: "Design & Development",
      description: "Now it comes to the designing part. The purpose of this phase is to produce a visually appealing app by adding graphics, icons, and features. The developers also add a number of functions and server-side elements under our Android app development services.",
      icon: Code,
      step: "02"
    },
    {
      title: "Testing & QA",
      description: "Our testing engineers will thoroughly inspect the app for flaws and make periodic updates to ensure its efficiency and seamless operation. During this stage, all bugs will be handled, and the final touches for the app deployment process will be implemented.",
      icon: CheckCircle,
      step: "03"
    },
    {
      title: "App Deployment",
      description: "The launch stage signals the start of the app's market phase. This may necessitate the deployment of the backend before the app can be made available for download in app stores. You can do a soft launch with a small group of people/internal team.",
      icon: Rocket,
      step: "04"
    }
  ];

  return (
    <section className="py-5 md:py-8 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 md:mb-24 text-center"
        >
          <motion.p
            className="text-sm font-semibold tracking-wider text-gray-500 uppercase mb-4"
            style={{ letterSpacing: '0.15em' }}
          >
            Our Process
          </motion.p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-gray-900 leading-tight">
            Android Development
            <span className="block font-semibold mt-1">Lifecycle</span>
          </h2>
          <p className="text-base md:text-lg text-gray-600 mt-6 max-w-3xl mx-auto leading-relaxed">
            Reach out to the largest Pool of end-users with customized Android App Development
          </p>
        </motion.div>

        {/* Three Phases - Accordion Style */}
        <div className="mb-24 space-y-4">
          {phases.map((phase, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              className="group"
            >
              <motion.button
                onClick={() => setExpandedPhase(expandedPhase === index ? null : index)}
                className="w-full bg-white border-2 border-gray-200 hover:border-gray-900 transition-all duration-300 p-6 md:p-8 text-left"
                whileHover={{ x: 10 }}
              >
                <div className="flex items-center justify-between gap-6">
                  <div className="flex items-center gap-6 flex-1">
                    <motion.div
                      className={`w-16 h-16 bg-gradient-to-br ${phase.color} flex items-center justify-center flex-shrink-0`}
                      animate={expandedPhase === index ? { rotate: 360 } : { rotate: 0 }}
                      transition={{ duration: 0.6 }}
                    >
                      <phase.icon className="w-8 h-8 text-white" strokeWidth={1.5} />
                    </motion.div>
                    <div className="flex-1">
                      <h3 className="text-xl md:text-2xl font-normal text-gray-900 mb-1">
                        {phase.title}
                      </h3>
                      <div className="text-sm text-gray-500">
                        {expandedPhase === index ? 'Click to collapse' : 'Click to expand'}
                      </div>
                    </div>
                  </div>
                  <motion.div
                    animate={{ rotate: expandedPhase === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown className="w-6 h-6 text-gray-900" strokeWidth={2} />
                  </motion.div>
                </div>
              </motion.button>

              <AnimatePresence>
                {expandedPhase === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="overflow-hidden bg-gray-50 border-x-2 border-b-2 border-gray-900"
                  >
                    <div className="p-6 md:p-8 grid md:grid-cols-2 gap-4">
                      {phase.items.map((item, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.1, duration: 0.4 }}
                          className="flex items-start gap-3 text-base md:text-lg text-gray-600"
                        >
                          <div className={`w-6 h-6 bg-gradient-to-br ${phase.color} flex items-center justify-center flex-shrink-0 mt-1`}>
                            <CheckCircle className="w-4 h-4 text-white" strokeWidth={2} />
                          </div>
                          <span>{item}</span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Four Stages - Horizontal Flow with Connector Lines */}
        <div className="relative">
          {/* Progress Line */}
          <div className="hidden md:block absolute top-20 left-0 right-0 h-1 bg-gray-200">
            <motion.div
              className="h-full bg-gray-900"
              initial={{ width: 0 }}
              animate={inView ? { width: `${(activeStage / (stages.length - 1)) * 100}%` } : {}}
              transition={{ duration: 1, delay: 1 }}
            />
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {stages.map((stage, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 1 + index * 0.2, duration: 0.6 }}
                onMouseEnter={() => setActiveStage(index)}
                className="group relative"
              >
                {/* Stage Node */}
                <motion.div
                  className="w-full bg-white border-2 border-gray-200 hover:border-gray-900 transition-all duration-300 p-6 relative"
                  whileHover={{ y: -10, scale: 1.05 }}
                >
                  {/* Connecting Circle */}
                  <div className="hidden md:flex absolute -top-8 left-1/2 transform -translate-x-1/2 w-16 h-16 bg-gray-900 rounded-full items-center justify-center z-10 border-4 border-white">
                    <span className="text-white text-lg font-semibold">{stage.step}</span>
                  </div>

                  <div className="mt-6">
                    <motion.div
                      className="w-12 h-12 bg-gray-900 flex items-center justify-center mb-4 mx-auto"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <stage.icon className="w-6 h-6 text-white" strokeWidth={1.5} />
                    </motion.div>

                    <h3 className="text-base md:text-lg font-normal text-gray-900 mb-3 text-center">
                      {stage.title}
                    </h3>

                    <p className="text-xs md:text-sm text-gray-600 leading-relaxed text-center">
                      {stage.description}
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// REDESIGNED: Services Section - Split Screen Reveal Design
const ServicesSection = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [selectedService, setSelectedService] = useState(0);

  const services = [
    {
      icon: <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="5" y="2" width="14" height="20" rx="2" />
        <path d="M12 18h.01" />
      </svg>,
      title: "Android Development",
      description: "Native Android apps built with Kotlin and Java, optimized for performance and user experience across all Android devices.",
      features: ["Material Design", "Play Store Optimization", "Native APIs Integration", "Kotlin & Java"],
      color: "from-green-400 to-green-600"
    },
    {
      icon: <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="5" y="2" width="14" height="20" rx="2" />
        <path d="M12 6v12" />
        <path d="M8 12h8" />
      </svg>,
      title: "iOS Development",
      description: "Elegant iOS applications developed with Swift, delivering seamless experiences on iPhone and iPad with Apple's latest technologies.",
      features: ["Swift UI Framework", "App Store Ready", "iOS SDK Integration", "iPadOS Support"],
      color: "from-blue-400 to-blue-600"
    },
    {
      icon: <Layout className="w-12 h-12" strokeWidth={1.5} />,
      title: "Cross-Platform Apps",
      description: "Cost-effective solutions using React Native and Flutter, enabling simultaneous deployment on both iOS and Android platforms.",
      features: ["React Native", "Flutter Framework", "Single Codebase", "Native Performance"],
      color: "from-purple-400 to-purple-600"
    },
    {
      icon: <Cloud className="w-12 h-12" strokeWidth={1.5} />,
      title: "Backend & API Development",
      description: "Robust backend infrastructure and RESTful APIs ensuring scalable, secure, and high-performance mobile applications.",
      features: ["REST & GraphQL APIs", "Microservices", "Cloud Integration", "Database Design"],
      color: "from-orange-400 to-orange-600"
    },
    {
      icon: <Database className="w-12 h-12" strokeWidth={1.5} />,
      title: "Database Design & Management",
      description: "Scalable database architecture with optimized queries, data modeling, and real-time synchronization for seamless app performance.",
      features: ["SQL & NoSQL", "Data Modeling", "Query Optimization", "Real-time Sync"],
      color: "from-pink-400 to-pink-600"
    },
    {
      icon: <ShieldCheck className="w-12 h-12" strokeWidth={1.5} />,
      title: "App Maintenance & Support",
      description: "Continuous support, updates, and optimization to keep your app running smoothly with the latest OS versions and security patches.",
      features: ["24/7 Support", "Regular Updates", "Bug Fixes", "Performance Monitoring"],
      color: "from-teal-400 to-teal-600"
    }
  ];

  return (
    <section className="py-4 md:py-8 bg-gray-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 md:mb-24 text-center"
        >
          <motion.p
            className="text-sm font-semibold tracking-wider text-gray-500 uppercase mb-4"
            style={{ letterSpacing: '0.15em' }}
          >
            What We Offer
          </motion.p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-gray-900 leading-tight">
            Experience your own Software
            <span className="block font-semibold mt-1">made for your brand</span>
          </h2>
          <p className="text-base md:text-lg text-gray-600 mt-6 max-w-3xl mx-auto leading-relaxed">
            It takes more than a good UI to provide a fantastic client experience. Research, planning, 
            development, testing, and continuous improvement are all part of our process.
          </p>
        </motion.div>

        {/* Split Screen Layout */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left Side - Service List */}
          <div className="space-y-3">
            {services.map((service, index) => (
              <motion.button
                key={index}
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                onClick={() => setSelectedService(index)}
                onMouseEnter={() => setSelectedService(index)}
                className={`w-full text-left p-6 md:p-8 transition-all duration-500 relative group ${
                  selectedService === index 
                    ? 'bg-white border-l-4 border-gray-900' 
                    : 'bg-white border-l-4 border-transparent hover:border-gray-300'
                }`}
              >
                <div className="flex items-center gap-6">
                  {/* Icon */}
                  <motion.div
                    className={`w-16 h-16 flex items-center justify-center flex-shrink-0 transition-all duration-500 ${
                      selectedService === index ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-900'
                    }`}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    {service.icon}
                  </motion.div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className={`text-lg md:text-xl font-normal transition-colors duration-500 ${
                        selectedService === index ? 'text-gray-900' : 'text-gray-700'
                      }`}>
                        {service.title}
                      </h3>
                      <motion.div
                        className={`ml-auto transition-all duration-500 ${
                          selectedService === index ? 'opacity-100' : 'opacity-0'
                        }`}
                      >
                        <ArrowRight className="w-5 h-5 text-gray-900" strokeWidth={2} />
                      </motion.div>
                    </div>
                    <p className={`text-xs md:text-sm transition-all duration-500 ${
                      selectedService === index ? 'text-gray-600' : 'text-gray-500 line-clamp-1'
                    }`}>
                      {selectedService === index ? service.description : service.description.substring(0, 50) + '...'}
                    </p>
                  </div>
                </div>

                {/* Bottom Progress Bar */}
                <motion.div
                  className="absolute bottom-0 left-0 h-1 bg-gray-900"
                  initial={{ width: 0 }}
                  animate={{ width: selectedService === index ? '100%' : '0%' }}
                  transition={{ duration: 0.5 }}
                />
              </motion.button>
            ))}
          </div>

          {/* Right Side - Service Details */}
          <div className="lg:sticky lg:top-24 h-fit">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedService}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.5 }}
                className="bg-white border-2 border-gray-200 p-8 md:p-12 relative overflow-hidden"
              >
                {/* Gradient Background */}
                <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${services[selectedService].color} opacity-10 blur-3xl`} />

                <div className="relative z-10">
                  {/* Large Number */}
                  <div className="text-[120px] font-light text-gray-900 opacity-5 leading-none mb-6">
                    {String(selectedService + 1).padStart(2, '0')}
                  </div>

                  {/* Icon */}
                  <motion.div
                    className="w-20 h-20 bg-gray-900 flex items-center justify-center text-white mb-8"
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ duration: 0.6, type: 'spring' }}
                  >
                    {services[selectedService].icon}
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-3xl md:text-4xl font-normal text-gray-900 mb-6">
                    {services[selectedService].title}
                  </h3>

                  {/* Description */}
                  <p className="text-base md:text-lg text-gray-600 leading-relaxed mb-8">
                    {services[selectedService].description}
                  </p>

                  {/* Features Grid */}
                  <div className="grid grid-cols-2 gap-4 mb-8">
                    {services[selectedService].features.map((feature, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1, duration: 0.4 }}
                        className="flex items-start gap-2"
                      >
                        <CheckCircle className="w-5 h-5 text-gray-900 flex-shrink-0 mt-0.5" strokeWidth={2} />
                        <span className="text-sm md:text-base text-gray-700">{feature}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 bg-gray-900 text-white text-sm font-medium tracking-wide hover:bg-gray-800 transition-colors flex items-center gap-2"
                  >
                    <span>Get Started</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={2} />
                  </motion.button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

// UPDATED: Circular Rotating Carousel - Fixed Hover Behavior
const TechnologiesSection = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [isPaused, setIsPaused] = useState(false);
  const [hoveredTech, setHoveredTech] = useState(null);

  const technologies = [
    { 
      name: "React Native", 
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      label: "Cross-platform mobile apps"
    },
    { 
      name: "Flutter", 
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg",
      label: "Fast native apps"
    },
    { 
      name: "Swift", 
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swift/swift-original.svg",
      label: "Native iOS development"
    },
    { 
      name: "Kotlin", 
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg",
      label: "Modern Android apps"
    },
    { 
      name: "Java", 
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
      label: "Android & backend"
    },
    { 
      name: "Firebase", 
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg",
      label: "Backend as a service"
    },
    { 
      name: "Node.js", 
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
      label: "JavaScript runtime"
    },
    { 
      name: "MongoDB", 
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
      label: "NoSQL database"
    },
    { 
      name: "PostgreSQL", 
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
      label: "Relational database"
    },
    { 
      name: "AWS", 
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg",
      label: "Cloud deployment & hosting"
    },
    { 
      name: "Docker", 
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
      label: "Containerization platform"
    },
    { 
      name: "Kubernetes", 
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg",
      label: "Container orchestration"
    },
  ];

  const handleTechHover = (index, isHovering) => {
    if (isHovering) {
      setHoveredTech(index);
      setIsPaused(true);
    } else {
      setHoveredTech(null);
      setIsPaused(false);
    }
  };

  return (
    <section className="py-5 md:py-8 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 md:mb-20 text-center"
        >
          <motion.p
            className="text-sm font-semibold tracking-wider text-gray-500 uppercase mb-4"
            style={{ letterSpacing: '0.15em' }}
          >
            Technologies We Use
          </motion.p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-gray-900 leading-tight">
            Powered by
            <span className="block font-semibold mt-1">Cutting-Edge Tools</span>
          </h2>
        </motion.div>

        {/* Circular Arrangement */}
        <div className="relative h-[600px] hidden md:flex items-center justify-center">
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            animate={!isPaused ? { rotate: 360 } : {}}
            transition={{
              duration: 40,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            {technologies.map((tech, index) => {
              const angle = (index / technologies.length) * 360;
              const radius = 250;
              const x = Math.cos((angle * Math.PI) / 180) * radius;
              const y = Math.sin((angle * Math.PI) / 180) * radius;
              const isHovered = hoveredTech === index;

              return (
                <motion.div
                  key={index}
                  className="absolute"
                  style={{
                    left: '50%',
                    top: '50%',
                    transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                    zIndex: isHovered ? 50 : 10
                  }}
                  onMouseEnter={() => handleTechHover(index, true)}
                  onMouseLeave={() => handleTechHover(index, false)}
                  whileHover={{ scale: 1.3 }}
                >
                  <div className="relative">
                    {/* Tech Circle */}
                    <motion.div
                      className={`w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-xl cursor-pointer transition-all duration-300 ${
                        isHovered ? 'border-4 border-gray-900' : 'border-4 border-gray-700'
                      }`}
                      animate={{ 
                        rotate: !isPaused ? -360 : 0
                      }}
                      transition={{
                        rotate: {
                          duration: 40,
                          repeat: Infinity,
                          ease: "linear"
                        }
                      }}
                    >
                      <img 
                        src={tech.logo} 
                        alt={tech.name}
                        className="w-12 h-12 object-contain"
                      />
                    </motion.div>

                    {/* Label Tooltip - Shows on Hover */}
                    <AnimatePresence>
                      {isHovered && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.8 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.8 }}
                          transition={{ duration: 0.3 }}
                          className="absolute top-full mt-4 left-1/2 transform -translate-x-1/2 whitespace-nowrap pointer-events-none"
                          style={{ zIndex: 100 }}
                        >
                          <div className="bg-gray-900 text-white px-4 py-3 relative shadow-2xl">
                            <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-gray-900 rotate-45" />
                            <div className="text-sm font-semibold mb-1">{tech.name}</div>
                            <div className="text-xs text-gray-300">{tech.label}</div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Center Circle */}
          <motion.div
            className="relative z-20 w-32 h-32 bg-gray-900 border-8 border-gray-700 rounded-full flex items-center justify-center"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Cpu className="w-12 h-12 text-white" strokeWidth={1.5} />
          </motion.div>
        </div>

        {/* Mobile Grid View */}
        <div className="md:hidden grid grid-cols-3 gap-4">
          {technologies.map((tech, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: index * 0.05, duration: 0.4 }}
              className="bg-white border-2 border-gray-900 p-4 flex flex-col items-center gap-2"
            >
              <img src={tech.logo} alt={tech.name} className="w-12 h-12 object-contain" />
              <span className="text-xs font-medium text-gray-900 text-center">{tech.name}</span>
              <span className="text-[10px] text-gray-600 text-center">{tech.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Innovations Portfolio Section
const InnovationsSection = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [selectedProject, setSelectedProject] = useState(0);

  const projects = [
    {
      title: "Pet Care App",
      description: "Comprehensive pet management solution with appointment scheduling, health tracking, and veterinary consultations.",
      image: "https://strydoprojects.com/wp-content/uploads/2026/01/1000179063.jpg",
      category: "Healthcare"
    },
    {
      title: "Event Management",
      description: "Complete event planning platform with ticketing, attendee management, and real-time event updates.",
      image: "https://strydoprojects.com/wp-content/uploads/2026/01/ev1.jpg",
      category: "Events"
    },
    {
      title: "Food Delivery App",
      description: "On-demand food ordering and delivery platform with real-time tracking and multiple payment options.",
      image: "https://strydoprojects.com/wp-content/uploads/2026/01/food.jpg",
      category: "Food & Beverage"
    },
    {
      title: "Petrol Delivery",
      description: "Revolutionary fuel delivery service bringing petrol and diesel directly to customers' locations.",
      image: "https://strydoprojects.com/wp-content/uploads/2026/01/petrol.jpg",
      category: "Logistics"
    },
    {
      title: "Expense Tracker",
      description: "Smart financial management app with budget tracking, expense categorization, and detailed analytics.",
      image: "https://strydoprojects.com/wp-content/uploads/2026/01/finance.jpg",
      category: "Finance"
    }
  ];

  return (
    <section className="py-5 md:py-8 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 md:mb-20"
        >
          <motion.p
            className="text-sm font-semibold tracking-wider text-gray-500 uppercase mb-4"
            style={{ letterSpacing: '0.15em' }}
          >
            Our Portfolio
          </motion.p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-gray-900 leading-tight">
            Our
            <span className="block font-semibold mt-1">Innovations</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">
          <div className="space-y-4">
            {projects.map((project, index) => (
              <motion.button
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                onClick={() => setSelectedProject(index)}
                className={`w-full text-left p-6 md:p-8 transition-all duration-300 relative ${
                  selectedProject === index ? 'bg-gray-50' : 'bg-transparent hover:bg-gray-50/50'
                }`}
                style={{
                  border: `1px solid ${selectedProject === index ? '#e5e7eb' : 'transparent'}`,
                  boxShadow: selectedProject === index ? '0 1px 3px rgba(0,0,0,0.05)' : 'none'
                }}
              >
                <motion.div
                  className="absolute left-0 top-0 bottom-0 w-0.5 bg-gray-900"
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: selectedProject === index ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                  style={{ originY: 0 }}
                />

                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className={`text-xl md:text-2xl font-light mb-1 transition-colors duration-300 ${
                      selectedProject === index ? 'text-gray-900' : 'text-gray-400'
                    }`}>
                      {String(index + 1).padStart(2, '0')}
                    </div>
                    <h3 className={`text-xl md:text-2xl font-normal mb-2 transition-colors duration-300 ${
                      selectedProject === index ? 'text-gray-900' : 'text-gray-700'
                    }`}>
                      {project.title}
                    </h3>
                    <div className="text-xs font-medium tracking-wider text-gray-500 uppercase">
                      {project.category}
                    </div>
                  </div>
                  <ArrowRight
                    className={`w-6 h-6 transition-all duration-300 flex-shrink-0 ${
                      selectedProject === index ? 'opacity-100 scale-100' : 'opacity-40 scale-90'
                    }`}
                    strokeWidth={1.5}
                  />
                </div>
              </motion.button>
            ))}
          </div>

          <div className="lg:sticky lg:top-24 h-fit">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedProject}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="bg-white border border-gray-200 overflow-hidden"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <motion.img
                    src={projects[selectedProject].image}
                    alt={projects[selectedProject].title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.6 }}
                  />
                </div>
                <div className="p-8 md:p-12">
                  <div className="text-xs font-medium tracking-wider text-gray-500 uppercase mb-4">
                    {projects[selectedProject].category}
                  </div>
                  <h3 className="text-3xl font-normal text-gray-900 mb-6">
                    {projects[selectedProject].title}
                  </h3>
                  <p className="text-base md:text-lg text-gray-600 leading-relaxed">
                    {projects[selectedProject].description}
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="mt-8 px-8 py-4 bg-gray-900 text-white text-sm font-medium tracking-wide hover:bg-gray-800 transition-colors flex items-center gap-2"
                  >
                    View Case Study
                    <ExternalLink className="w-4 h-4" strokeWidth={2} />
                  </motion.button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

// Main Component
const AppDev = () => {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <TopBar />
      <Navbar />
      <HeroSection />
      <DevelopmentLifecycle />
      <ServicesSection />
      <TechnologiesSection />
      <InnovationsSection />
      <Footer />
    </div>
  );
};

export default AppDev;