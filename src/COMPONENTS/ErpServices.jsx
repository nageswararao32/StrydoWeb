import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import { motion, AnimatePresence } from 'framer-motion';
import { Footer } from './FeaturesSection';
import { 
  ChevronDown, Code, Smartphone, TrendingUp, Cloud, Server, Database, Cpu, Globe, Boxes,
  Shield, Zap, Users, Award, Star, ArrowRight, Linkedin, Twitter, Facebook, Instagram, 
  Mail, Phone, MapPin, ChevronLeft, ChevronRight, CheckCircle, Target, Clock, ThumbsUp, 
  Lightbulb, Menu, X, ExternalLink, Sparkles, Rocket, Heart, Briefcase, Layout, BarChart3,
  Lock, Layers, GitBranch, Monitor, Wifi, Settings, Brain, Activity, ShieldCheck, 
  Smartphone as MobileIcon, FileText, DollarSign, TrendingDown, Package, BarChart, 
  CreditCard, Calculator, Receipt, FileSpreadsheet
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

// Hero Section
const ERPHeroSection = () => {
  return (
    <section className="relative min-h-[600px] lg:min-h-[700px] flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1920&q=80"
          alt="ERP Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/95 via-gray-900/85 to-gray-900/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div 
              className="inline-block mb-6 px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <span className="text-xs font-semibold text-white uppercase tracking-wider">
                Enterprise Resource Planning
              </span>
            </motion.div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-light text-white mb-6 leading-none">
              Transform Your
              <br />
              <span className="font-semibold">Business Operations</span>
            </h1>

            <p className="text-xl text-gray-300 mb-8 leading-relaxed font-normal max-w-2xl">
              Streamline processes, boost productivity, and drive growth with our comprehensive ERP solutions tailored for modern businesses.
            </p>

            <div className="flex flex-wrap gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white text-gray-900 font-semibold text-sm hover:bg-gray-100 transition-colors flex items-center gap-2"
              >
                Get Started
                <ArrowRight className="w-4 h-4" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 border border-white text-white font-semibold text-sm hover:bg-white/10 transition-colors"
              >
                View Demo
              </motion.button>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="grid grid-cols-3 gap-8 mt-16 pt-8 border-t border-white/20"
          >
            {[
              { value: '1Cr+', label: 'Active Users' },
              { value: '40%', label: 'Cost Reduction' },
              { value: '99.9%', label: 'Uptime' }
            ].map((stat, i) => (
              <div key={i}>
                <h3 className="text-3xl md:text-4xl font-light text-white mb-1">{stat.value}</h3>
                <p className="text-sm text-gray-400 font-normal">{stat.label}</p>
              </div>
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
        <ChevronDown className="w-6 h-6 text-white/60" />
      </motion.div>
    </section>
  );
};

// Popular ERP Products Section
const ERPProductsSection = () => {
  const [hoveredProduct, setHoveredProduct] = useState(null);

  const products = [
    {
      name: 'SAP S/4HANA',
      description: 'Intelligent ERP suite for large enterprises with real-time analytics and AI capabilities.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/5/59/SAP_2011_logo.svg',
      features: ['Real-time Analytics', 'Cloud-Native', 'AI Integration']
    },
    {
      name: 'Oracle NetSuite',
      description: 'Cloud-based ERP platform for financial management, inventory, and e-commerce.',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/5/50/Oracle_logo.svg',
      features: ['Cloud-Based', 'Scalable', 'Multi-Currency']
    },
    {
      name: 'Microsoft Dynamics 365',
      description: 'Unified platform combining CRM and ERP capabilities for seamless operations.',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg',
      features: ['CRM Integration', 'Power BI', 'Office 365']
    },
    {
      name: 'Odoo',
      description: 'Open-source ERP with modular apps for every business need from sales to accounting.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a7/Odoo_Official_Logo.png',
      features: ['Open Source', 'Modular', 'Affordable']
    },
    {
      name: 'Salesforce',
      description: 'World\'s #1 CRM platform with comprehensive business automation tools.',
      image: 'https://images.unsplash.com/photo-1557426272-fc759fdf7a8d?w=800&q=80',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/f/f9/Salesforce.com_logo.svg',
      features: ['CRM Leader', 'Automation', 'Mobile-First']
    },
    {
      name: 'Zoho One',
      description: 'All-in-one suite with 45+ integrated applications for complete business management.',
      image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&q=80',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/3/37/Zoho_logo.svg',
      features: ['45+ Apps', 'Integrated', 'Affordable']
    }
  ];

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div 
            className="inline-block mb-4 px-4 py-1.5 bg-gray-50 border border-gray-200"
            style={{ letterSpacing: '0.1em' }}
          >
            <span className="text-xs font-semibold text-gray-900 uppercase">Industry Leaders</span>
          </motion.div>
          
          <h2 className="text-5xl md:text-6xl font-light text-gray-900 mb-6 leading-none">
            Popular ERP Solutions
          </h2>
          
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed font-normal">
            Explore industry-leading ERP platforms trusted by businesses worldwide.
          </p>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onHoverStart={() => setHoveredProduct(product.name)}
              onHoverEnd={() => setHoveredProduct(null)}
              className="group relative overflow-hidden bg-white border border-gray-200"
              style={{
                boxShadow: hoveredProduct === product.name 
                  ? '0 20px 60px -12px rgba(0,0,0,0.25)' 
                  : '0 1px 3px rgba(0,0,0,0.05)'
              }}
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden bg-gray-100">
                <motion.img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  animate={{
                    scale: hoveredProduct === product.name ? 1.1 : 1
                  }}
                  transition={{ duration: 0.6 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent" />
                
                {/* Logo */}
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-white p-4 w-32 h-16 flex items-center justify-center">
                    <img 
                      src={product.logo} 
                      alt={`${product.name} logo`}
                      className="max-w-full max-h-full object-contain"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.parentElement.innerHTML = `<div class="text-sm font-semibold text-gray-900">${product.name}</div>`;
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{product.name}</h3>
                <p className="text-sm text-gray-600 mb-4 leading-relaxed font-normal">
                  {product.description}
                </p>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {product.features.map((feature, i) => (
                    <span 
                      key={i}
                      className="px-3 py-1 bg-gray-50 text-xs font-medium text-gray-700"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <motion.div
                  className="flex items-center gap-2 text-sm font-medium text-gray-900"
                  animate={{
                    x: hoveredProduct === product.name ? 8 : 0
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={2} />
                </motion.div>
              </div>

              {/* Accent Line */}
              <motion.div
                className="absolute bottom-0 left-0 right-0 h-1 bg-gray-900"
                animate={{
                  scaleX: hoveredProduct === product.name ? 1 : 0
                }}
                transition={{ duration: 0.4 }}
                style={{ originX: 0 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// InvoiceHub Section
const InvoiceHubSection = () => {
  const [activeFeature, setActiveFeature] = useState(0);

  const features = [
    {
      icon: FileText,
      title: 'GST Billing',
      description: 'Create professional GST-compliant invoices in seconds and share them instantly with customers.',
      benefits: ['Auto GST Calculation', 'Multiple Templates', 'Instant Sharing']
    },
    {
      icon: Package,
      title: 'Inventory Management',
      description: 'Track stock levels, manage products, and get low-stock alerts to never run out of inventory.',
      benefits: ['Real-time Tracking', 'Low Stock Alerts', 'Multi-location']
    },
    {
      icon: Calculator,
      title: 'Automated GST Filing',
      description: 'Generate ready-to-file GST returns with a few clicks. No manual calculations needed.',
      benefits: ['Auto-generated Returns', 'GSTR Reports', 'Error-free Filing']
    },
    {
      icon: BarChart,
      title: 'Business Reports',
      description: 'Get detailed insights with sales reports, profit & loss statements, and cash flow analysis.',
      benefits: ['P&L Reports', 'Sales Analytics', 'Tax Reports']
    },
    {
      icon: CreditCard,
      title: 'Payment Tracking',
      description: 'Manage receivables and payables efficiently with automated payment reminders.',
      benefits: ['Payment Reminders', 'Credit Management', 'Multi-payment Modes']
    },
    {
      icon: Users,
      title: 'Multi-user Access',
      description: 'Collaborate with your team with role-based access and permissions.',
      benefits: ['Role-based Access', 'Team Collaboration', 'Activity Logs']
    }
  ];

  const stats = [
    { value: '1 Cr+', label: 'Happy SMEs' },
    { value: '5 Cr+', label: 'Invoices Generated' },
    { value: '99.9%', label: 'Uptime' },
    { value: '4.8/5', label: 'User Rating' }
  ];

  return (
    <section className="py-20 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div 
            className="inline-block mb-4 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white"
            initial={{ scale: 0.9 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
          >
            <span className="text-xs font-semibold uppercase tracking-wider flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              Our Flagship Product
            </span>
          </motion.div>
          
          <h2 className="text-5xl md:text-6xl font-light text-gray-900 mb-4 leading-none">
            InvoiceHub
          </h2>
          
          <h3 className="text-2xl md:text-3xl font-light text-gray-700 mb-6">
            GST Billing Software for Small Businesses
          </h3>
          
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed font-normal">
            Manage your business professionally with InvoiceHub, India's leading software for billing, inventory, and accounting. Join <span className="font-semibold text-gray-900">1 Cr+ satisfied SMEs</span> in India who trust InvoiceHub.
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Left: Image/Visual */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative h-[500px] overflow-hidden bg-white border border-gray-200 p-8">
              <img 
                src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80"
                alt="InvoiceHub Dashboard"
                className="w-full h-full object-cover rounded-lg"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent" />
              
              {/* Floating Feature Cards */}
              <motion.div
                className="absolute top-8 right-8 bg-white p-4 shadow-lg max-w-xs"
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 3 }}
              >
                <div className="flex items-center gap-3 mb-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-sm font-semibold text-gray-900">GST Compliant</span>
                </div>
                <p className="text-xs text-gray-600">100% GST compliant invoices</p>
              </motion.div>

              <motion.div
                className="absolute bottom-8 left-8 bg-white p-4 shadow-lg max-w-xs"
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 3, delay: 0.5 }}
              >
                <div className="flex items-center gap-3 mb-2">
                  <Zap className="w-5 h-5 text-yellow-600" />
                  <span className="text-sm font-semibold text-gray-900">Lightning Fast</span>
                </div>
                <p className="text-xs text-gray-600">Generate invoices in seconds</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Right: Features */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="space-y-4">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                const isActive = activeFeature === index;
                
                return (
                  <motion.div
                    key={index}
                    onClick={() => setActiveFeature(index)}
                    onHoverStart={() => setActiveFeature(index)}
                    className="bg-white border border-gray-200 p-6 cursor-pointer transition-all duration-300"
                    style={{
                      boxShadow: isActive 
                        ? '0 10px 40px -12px rgba(0,0,0,0.15)' 
                        : '0 1px 3px rgba(0,0,0,0.05)'
                    }}
                  >
                    <div className="flex items-start gap-4">
                      <motion.div 
                        className="w-12 h-12 bg-gray-50 flex items-center justify-center flex-shrink-0"
                        animate={{
                          backgroundColor: isActive ? '#111827' : '#F9FAFB',
                          scale: isActive ? 1.1 : 1
                        }}
                        transition={{ duration: 0.3 }}
                      >
                        <Icon 
                          className="w-6 h-6" 
                          style={{ color: isActive ? '#FFFFFF' : '#111827' }}
                          strokeWidth={1.5}
                        />
                      </motion.div>

                      <div className="flex-1">
                        <h4 className="text-lg font-semibold text-gray-900 mb-2">
                          {feature.title}
                        </h4>
                        <p className="text-sm text-gray-600 mb-3 leading-relaxed font-normal">
                          {feature.description}
                        </p>

                        <AnimatePresence>
                          {isActive && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="space-y-2"
                            >
                              {feature.benefits.map((benefit, i) => (
                                <div key={i} className="flex items-center gap-2">
                                  <CheckCircle className="w-4 h-4 text-green-600" />
                                  <span className="text-xs text-gray-700">{benefit}</span>
                                </div>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      <motion.div
                        animate={{ rotate: isActive ? 90 : 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <ArrowRight className="w-5 h-5 text-gray-400" />
                      </motion.div>
                    </div>

                    {/* Accent Line */}
                    <motion.div
                      className="h-1 bg-gray-900 mt-4"
                      animate={{
                        scaleX: isActive ? 1 : 0
                      }}
                      transition={{ duration: 0.4 }}
                      style={{ originX: 0 }}
                    />
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12"
        >
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <h3 className="text-4xl md:text-5xl font-light text-gray-900 mb-2">{stat.value}</h3>
              <p className="text-sm text-gray-600 font-normal">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="inline-flex flex-col sm:flex-row gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 bg-gray-900 text-white font-semibold text-sm hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
            >
              Start Free Trial
              <Rocket className="w-4 h-4" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 border-2 border-gray-900 text-gray-900 font-semibold text-sm hover:bg-gray-900 hover:text-white transition-colors"
            >
              Schedule Demo
            </motion.button>
          </div>

          <p className="text-sm text-gray-500 mt-4 font-normal">
            No credit card required • 14-day free trial • Cancel anytime
          </p>
        </motion.div>
      </div>
    </section>
  );
};

// Main Component
const ErpServicesDesign1 = () => {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <TopBar />
      <Navbar />
      
      <div className="pt-[52px]">
        <ERPHeroSection />
        <ERPProductsSection />
        <InvoiceHubSection />
      </div>

      <Footer />
    </div>
  );
};

export default ErpServicesDesign1;