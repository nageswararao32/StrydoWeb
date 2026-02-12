import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Footer } from './FeaturesSection';
import { 
  ChevronDown, TrendingUp, Users, Star, ArrowRight, 
  Phone, CheckCircle, Search, Share2, FileText, MousePointer, 
  Play, Download, Rocket, Target, BarChart3, Zap, Award, 
  Eye, PenTool, Hash, MessageSquare, Mail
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

// Hero Section with Attractive Image
const DMHeroSection2 = () => {
  const [heroRef, heroInView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section ref={heroRef} className="relative min-h-[92vh] flex items-center pt-28 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <motion.div 
          className="absolute inset-0 bg-cover bg-center"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          style={{ 
            backgroundImage: "url('https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1920&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/95 via-gray-900/90 to-gray-900/85" />
        
        {/* Animated Grid */}
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px'
        }} />

        {/* Floating particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            initial={{ 
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000), 
              y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800),
              opacity: 0 
            }}
            animate={{ 
              y: [null, Math.random() * -100 - 50],
              opacity: [0, 1, 0]
            }}
            transition={{ 
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 2
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={heroInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <motion.div 
              className="inline-flex items-center gap-2 mt-4 mb-6 px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20"
              initial={{ opacity: 0, y: 20 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              style={{ letterSpacing: '0.15em' }}
            >
              <TrendingUp className="w-4 h-4 text-white" strokeWidth={2} />
              <span className="text-xs font-semibold text-white uppercase">
                Data-Driven Marketing
              </span>
            </motion.div>

            <motion.h1 
              className="text-5xl md:text-6xl lg:text-7xl font-light text-white mb-6 leading-none"
              initial={{ opacity: 0, y: 30 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Scale Your
              <motion.span 
                className="block font-medium mt-3"
                initial={{ opacity: 0, x: -30 }}
                animate={heroInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                Digital Presence
              </motion.span>
            </motion.h1>

            <motion.p 
              className="text-lg md:text-xl text-white/90 leading-relaxed mb-12 max-w-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              Transform your brand with cutting-edge digital marketing strategies. From SEO to social media, we deliver measurable results that drive real growth.
            </motion.p>

            <motion.div 
              className="flex flex-wrap gap-4 mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 bg-white text-gray-900 font-medium flex items-center gap-2 hover:bg-gray-100 transition-all shadow-lg"
              >
                <span>Schedule Strategy Call</span>
                <ArrowRight className="w-5 h-5" strokeWidth={2} />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white font-medium hover:bg-white/20 transition-all flex items-center gap-2"
              >
                <Play className="w-5 h-5" strokeWidth={2} />
                <span>Watch Video</span>
              </motion.button>
            </motion.div>

            {/* Social Proof */}
            <motion.div 
              className="flex items-center gap-8 pt-6 border-t border-white/20"
              initial={{ opacity: 0, y: 20 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <div className="flex -space-x-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <motion.div 
                    key={i} 
                    className="w-10 h-10 rounded-full border-2 border-gray-900 bg-gray-700 overflow-hidden"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={heroInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.9 + i * 0.1, duration: 0.3 }}
                  >
                    <img 
                      src={`https://i.pravatar.cc/150?img=${i}`}
                      alt={`Client ${i}`}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-sm text-white/80">Trusted by 500+ businesses</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Visual - Dashboard Preview */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={heroInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative hidden lg:block"
          >
            <div className="relative">
              {/* Main Dashboard Image */}
              <motion.div
                className="relative z-10 overflow-hidden shadow-2xl border-4 border-white/20"
                animate={{ y: [0, -15, 0] }}
                transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              >
                <img 
                  src="data:image/jpeg;base64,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"
                  alt="Marketing Dashboard"
                  className="w-full h-auto"
                />
              </motion.div>

              {/* Floating Metric Cards */}
              <motion.div
                className="absolute -top-8 -left-8 bg-white p-5 shadow-2xl z-20"
                animate={{ 
                  y: [0, -12, 0],
                  rotate: [-2, 2, -2]
                }}
                transition={{ repeat: Infinity, duration: 5 }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gray-900 flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-white" strokeWidth={2} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide">Revenue</p>
                    <p className="text-2xl font-medium text-gray-900">+245%</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="absolute -bottom-8 -right-8 bg-white p-5 shadow-2xl z-20"
                animate={{ 
                  y: [0, 12, 0],
                  rotate: [2, -2, 2]
                }}
                transition={{ repeat: Infinity, duration: 6, delay: 0.5 }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gray-900 flex items-center justify-center">
                    <Users className="w-6 h-6 text-white" strokeWidth={2} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide">Engagement</p>
                    <p className="text-2xl font-medium text-gray-900">5.2M</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="absolute top-1/2 -translate-y-1/2 -right-12 bg-gray-900 text-white p-5 shadow-2xl z-20"
                animate={{ x: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 4 }}
              >
                <p className="text-xs font-semibold uppercase tracking-wide mb-1">ROI</p>
                <p className="text-3xl font-medium">320%</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs text-white/60 font-medium uppercase tracking-wide">Explore Services</span>
          <ChevronDown className="w-5 h-5 text-white/60" strokeWidth={2} />
        </div>
      </motion.div>
    </section>
  );
};

// Core Services Section with Images
const CoreServicesSection2 = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [sectionRef, sectionInView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const services = [
    {
      icon: Search,
      title: 'Search Engine Optimization',
      shortTitle: 'SEO',
      description: 'Whether you\'re a little business or a big corporation, search engine optimization is critical to your online success. You\'ll need high-quality SEO services if you want to rank better in search engines. This is where we come in!',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeihi2sdsZ2HGUqUI5AAejjnRya-ve0ZEW7g&s',
      color: 'bg-gray-900',
      metrics: [
        { label: 'Avg. Ranking', value: 'Top 3' },
        { label: 'Traffic Increase', value: '+180%' }
      ]
    },
    {
      icon: Share2,
      title: 'Social Media Marketing',
      shortTitle: 'SMM',
      description: 'Social media marketing is a strategy for driving large amounts of visitors to your website. You can quickly turn your social media accounts into a powerful tool that brings more consumers, traffic, and interaction utilising Social Media with a unique social media marketing plan customised for your business.',
      image: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=1200&q=80',
      color: 'bg-gray-900',
      metrics: [
        { label: 'Engagement Rate', value: '+350%' },
        { label: 'Followers Growth', value: '5M+' }
      ]
    },
    {
      icon: FileText,
      title: 'Content Marketing',
      shortTitle: 'Content',
      description: 'Reach out to potential clients with relevant material delivered via the appropriate channels. We develop the perfect content for your organisation using the correct digital methods to enhance engagement and deliver actual value through conversion optimization.',
      image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1200&q=80',
      color: 'bg-gray-900',
      metrics: [
        { label: 'Content Pieces', value: '1000+' },
        { label: 'Conversion Rate', value: '+85%' }
      ]
    },
    {
      icon: MousePointer,
      title: 'Ad Management',
      shortTitle: 'PPC',
      description: 'Digital advertising can help you reach out to a sea of potential clients, thanks to the ever-increasing internet usage and smartphone availability. Our ad management services can help you achieve your goals, whether it\'s increasing traffic to your website, bringing in new consumers, or increasing conversions.',
      image: 'https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=1200&q=80',
      color: 'bg-gray-900',
      metrics: [
        { label: 'ROAS', value: '420%' },
        { label: 'Cost Per Click', value: '-65%' }
      ]
    }
  ];

  return (
    <section ref={sectionRef} className="py-10 md:py-12 bg-white overflow-hidden">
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
            <span className="text-xs font-semibold text-gray-900 uppercase">Core Services</span>
          </motion.div>
          
          <motion.h2 
            className="text-4xl md:text-5xl lg:text-6xl font-light text-gray-900 mb-6 leading-none"
            initial={{ opacity: 0, y: 20 }}
            animate={sectionInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            What We Do
            <span className="block font-medium mt-2">Best</span>
          </motion.h2>
          
          <motion.p 
            className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={sectionInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Comprehensive digital marketing solutions designed to elevate your brand and drive measurable results.
          </motion.p>
        </motion.div>

        {/* Services - Alternating Layout */}
        <div className="space-y-32">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isEven = index % 2 === 0;
            const isHovered = hoveredIndex === index;

            return (
              <ServiceCard
                key={index}
                service={service}
                index={index}
                isEven={isEven}
                isHovered={isHovered}
                setHoveredIndex={setHoveredIndex}
                Icon={Icon}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};

const ServiceCard = ({ service, index, isEven, isHovered, setHoveredIndex, Icon }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8 }}
      onMouseEnter={() => setHoveredIndex(index)}
      onMouseLeave={() => setHoveredIndex(null)}
      className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
        isEven ? '' : 'lg:grid-flow-dense'
      }`}
    >
      {/* Image Section */}
      <div className={`relative ${isEven ? '' : 'lg:col-start-2'}`}>
        <div className="relative h-[500px] overflow-hidden bg-gray-100">
          {/* Background Image */}
          <motion.div
            className="absolute inset-0"
            animate={{
              scale: isHovered ? 1.1 : 1
            }}
            transition={{ duration: 0.8 }}
          >
            <img 
              src={service.image}
              alt={service.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gray-900/60" />
          </motion.div>
          
          {/* Icon Badge */}
          <motion.div 
            className="absolute top-8 left-8 w-20 h-20 bg-white flex items-center justify-center shadow-xl z-10"
            animate={{
              rotate: isHovered ? 360 : 0,
              scale: isHovered ? 1.1 : 1
            }}
            transition={{ duration: 0.6 }}
          >
            <Icon className="w-10 h-10 text-gray-900" strokeWidth={1.5} />
          </motion.div>

          {/* Metrics Overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-gray-900 to-transparent z-10">
            <div className="grid grid-cols-2 gap-6">
              {service.metrics.map((metric, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ 
                    opacity: inView ? (isHovered ? 1 : 0.8) : 0,
                    y: inView ? (isHovered ? 0 : 10) : 20
                  }}
                  transition={{ delay: i * 0.1 + 0.3, duration: 0.5 }}
                >
                  <p className="text-3xl font-medium text-white mb-1">{metric.value}</p>
                  <p className="text-xs text-white/80 font-medium uppercase tracking-wide">{metric.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className={isEven ? '' : 'lg:col-start-1'}>
        <motion.div
          initial={{ opacity: 0, x: isEven ? -30 : 30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <motion.div 
            className="inline-block mb-6 px-4 py-2 bg-gray-900"
            whileHover={{ scale: 1.05 }}
          >
            <span className="text-sm font-semibold text-white uppercase tracking-wider">
              {service.shortTitle}
            </span>
          </motion.div>

          <h3 className="text-3xl md:text-4xl lg:text-5xl font-light text-gray-900 mb-6 leading-tight">
            {service.title}
          </h3>

          <p className="text-base md:text-lg text-gray-600 mb-8 leading-relaxed">
            {service.description}
          </p>

          <motion.button
            whileHover={{ scale: 1.05, x: 8 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gray-900 text-white font-medium hover:bg-gray-800 transition-colors flex items-center gap-3 group"
          >
            <span>Explore Service</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" strokeWidth={2} />
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  );
};

// Additional Services Section - FIXED HEIGHT ISSUE
const AdditionalServicesSection2 = () => {
  const [selectedService, setSelectedService] = useState(null);
  const [sectionRef, sectionInView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const services = [
    {
      icon: Share2,
      title: 'Social Media Marketing',
      description: 'Build brand awareness and engage your audience across all social platforms.',
      features: ['Platform Strategy', 'Content Creation', 'Community Management', 'Influencer Marketing']
    },
    {
      icon: Search,
      title: 'Search Engine Optimization',
      description: 'Dominate search rankings with comprehensive SEO strategies that drive organic traffic.',
      features: ['Technical SEO', 'Keyword Research', 'Link Building', 'Content Optimization']
    },
    {
      icon: TrendingUp,
      title: 'Search Engine Marketing',
      description: 'Get instant visibility through targeted PPC campaigns that deliver qualified leads.',
      features: ['Google Ads', 'Bing Ads', 'Shopping Campaigns', 'Remarketing']
    },
    {
      icon: Mail,
      title: 'Email Marketing',
      description: 'Nurture relationships and drive conversions with personalized email campaigns.',
      features: ['Email Automation', 'List Segmentation', 'A/B Testing', 'Newsletter Design']
    }
  ];

  return (
    <section ref={sectionRef} className="py-20 md:py-32 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={sectionInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div 
            className="inline-block mb-6 px-4 py-2 bg-white border border-gray-200"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={sectionInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ letterSpacing: '0.15em' }}
          >
            <span className="text-xs font-semibold text-gray-900 uppercase">Extended Offerings</span>
          </motion.div>
          
          <motion.h2 
            className="text-4xl md:text-5xl lg:text-6xl font-light text-gray-900 mb-6 leading-none"
            initial={{ opacity: 0, y: 20 }}
            animate={sectionInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Additional
            <span className="block font-medium mt-2">Services</span>
          </motion.h2>
          
          <motion.p 
            className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={sectionInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Complete your digital marketing toolkit with our specialized services.
          </motion.p>
        </motion.div>

        {/* Services Grid - FIXED: Each card manages its own height */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isSelected = selectedService === index;

            return (
              <AdditionalServiceCard
                key={index}
                service={service}
                index={index}
                isSelected={isSelected}
                setSelectedService={setSelectedService}
                Icon={Icon}
                sectionInView={sectionInView}
              />
            );
          })}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={sectionInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 bg-gray-900 p-12 md:p-16 text-white relative overflow-hidden"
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

          <div className="relative z-10 text-center">
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-light mb-4 leading-tight">
              Ready to
              <span className="block font-medium mt-2">Grow?</span>
            </h3>
            <p className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed">
              Let's create a custom digital marketing strategy that delivers real results for your business.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-white text-gray-900 font-medium flex items-center gap-3 shadow-lg"
              >
                <span>Start Your Campaign</span>
                <Rocket className="w-5 h-5" strokeWidth={2} />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 border-2 border-white text-white font-medium hover:bg-white/10 transition-colors flex items-center gap-3"
              >
                <Download className="w-5 h-5" strokeWidth={2} />
                <span>Download Case Study</span>
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// FIXED: Individual card component with isolated height management
const AdditionalServiceCard = ({ service, index, isSelected, setSelectedService, Icon, sectionInView }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      onClick={() => setSelectedService(isSelected ? null : index)}
      className="group cursor-pointer flex"
    >
      <motion.div 
        className="relative flex-1 flex flex-col bg-white border-2 border-gray-200 p-8 overflow-hidden transition-all duration-300"
        animate={{
          borderColor: isSelected ? '#111827' : '#e5e7eb',
          boxShadow: isSelected 
            ? '0 20px 60px -12px rgba(0,0,0,0.25)' 
            : '0 1px 3px rgba(0,0,0,0.05)'
        }}
        whileHover={{
          y: -4
        }}
      >
        {/* Icon */}
        <motion.div 
          className="w-16 h-16 bg-gray-900 flex items-center justify-center mb-6 flex-shrink-0"
          animate={{
            scale: isSelected ? 1.1 : 1
          }}
          transition={{ duration: 0.3 }}
        >
          <Icon className="w-8 h-8 text-white" strokeWidth={1.5} />
        </motion.div>

        {/* Title */}
        <h3 className="text-xl md:text-2xl font-light text-gray-900 mb-4 leading-tight">
          {service.title}
        </h3>

        {/* Description */}
        <p className="text-sm md:text-base text-gray-600 mb-6 leading-relaxed flex-grow">
          {service.description}
        </p>

        {/* Features - Show on selection - FIXED: No longer affects other cards */}
        <AnimatePresence>
          {isSelected && (
            <motion.div
              initial={{ opacity: 0, height: 0, marginBottom: 0 }}
              animate={{ opacity: 1, height: 'auto', marginBottom: 24 }}
              exit={{ opacity: 0, height: 0, marginBottom: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-2 overflow-hidden"
            >
              {service.features.map((feature, i) => (
                <motion.div 
                  key={i} 
                  className="flex items-center gap-2"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <CheckCircle className="w-4 h-4 text-gray-900 flex-shrink-0" strokeWidth={2} />
                  <span className="text-xs md:text-sm text-gray-700 font-medium">{feature}</span>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* CTA */}
        <motion.div
          className="flex items-center gap-2 text-sm font-medium text-gray-900 mt-auto"
          animate={{
            x: isSelected ? 8 : 0
          }}
          transition={{ duration: 0.3 }}
        >
          <span>{isSelected ? 'Close' : 'Learn More'}</span>
          <motion.div
            animate={{ rotate: isSelected ? 90 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <ArrowRight className="w-4 h-4" strokeWidth={2} />
          </motion.div>
        </motion.div>

        {/* Bottom Line */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-1 bg-gray-900"
          animate={{
            scaleX: isSelected ? 1 : 0
          }}
          transition={{ duration: 0.4 }}
          style={{ originX: 0 }}
        />
      </motion.div>
    </motion.div>
  );
};

// Main Component
const DigitalMarketingServDesign2 = () => {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <TopBar />
      <Navbar />
      
      <DMHeroSection2 />
      <CoreServicesSection2 />
      <AdditionalServicesSection2 />

      <Footer />
    </div>
  );
};

export default DigitalMarketingServDesign2;