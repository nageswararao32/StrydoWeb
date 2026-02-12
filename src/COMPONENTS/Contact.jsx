import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { z } from 'zod';
import {
  Footer
} from './FeaturesSection';

import { 
  Phone, Mail, MapPin, Instagram, Facebook, Twitter, Linkedin,
  Send, CheckCircle, Clock, Users, Award, ArrowUpRight, ExternalLink,
  Building2, Globe, MessageSquare, User, Smartphone, Zap, Target, 
  HeadphonesIcon, MapPinned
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

// Form validation schema
const contactSchema = z.object({
  fullName: z.string().min(3, 'Name must be at least 3 characters').max(50, 'Name is too long'),
  email: z.string().email('Please enter a valid email address'),
  phoneNumber: z.string().regex(/^[0-9]{10}$/, 'Please enter a valid 10-digit phone number'),
  message: z.string().min(10, 'Message must be at least 10 characters').max(500, 'Message is too long')
});

const ContactDesign1 = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [formRef, formInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [mapRef, mapInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phoneNumber: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const offices = [
    {
      name: "Corporate Office - Vellore",
      address: "257 Sapthagiri Complex, 2nd Floor, Katpadi Main Road, Katpadi, Vellore, Tamil Nadu 632007",
      phones: ["+91 9362 620 620", "+91 9080 97 8090"],
      landline: "0416-2241901",
      emails: ["vellore.strydo@gmail.com", "support@strydotech.com"],
      mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!1s0x3bad476bfc8abd7b:0xd4f36af5e1b935dd?source=g.page.share",
      mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.1!2d79.1!3d12.9!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bad476bfc8abd7b%3A0xd4f36af5e1b935dd!2sVellore!5e0!3m2!1sen!2sin!4v1234567890"
    },
    {
      name: "Tirupati Office",
      address: "NO 103, 2nd Floor, Prakasam Rd, Balaji Colony, Tirupati, Andhra Pradesh 517501",
      phones: ["+91 9538 537 537", "+91 999 422 5562"],
      landline: "0877-227901",
      emails: ["tirupati.strydo@gmail.com", "support@strydotech.com"],
      mapUrl: "https://www.google.com/maps/place/Strydo+Technologies+Pvt+Ltd/@13.630978,79.4131074,17z/data=!4m5!3m4!1s0x0:0xbaa40563b9cfcb8b!8m2!3d13.6306443!4d79.4131074?shorturl=1",
      mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3827.5!2d79.413!3d13.631!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0xbaa40563b9cfcb8b!2sStrydo+Technologies!5e0!3m2!1sen!2sin!4v1234567890"
    }
  ];

  const socialLinks = [
    { icon: Instagram, url: "https://www.instagram.com/strydo_tech/", name: "Instagram" },
    { icon: Facebook, url: "https://www.facebook.com/Strydotech", name: "Facebook" },
    { icon: Twitter, url: "https://x.com/strydo_tech", name: "Twitter" },
    { icon: Linkedin, url: "https://www.linkedin.com/company/strydotech", name: "LinkedIn" }
  ];

  const quickStats = [
    { icon: Clock, value: "24/7", label: "Support Available" },
    { icon: MapPinned, value: "2", label: "Office Locations" },
    { icon: Users, value: "500+", label: "Happy Clients" },
    { icon: Award, value: "98%", label: "Success Rate" }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  setIsSubmitting(true);

  const result = contactSchema.safeParse(formData);

  if (!result.success) {
    const newErrors = {};

    result.error.issues.forEach((issue) => {
      const fieldName = issue.path[0];
      if (fieldName) {
        newErrors[fieldName] = issue.message;
      }
    });

    setErrors(newErrors);
    setIsSubmitting(false);
    return;
  }

  setErrors({});

  await new Promise((resolve) => setTimeout(resolve, 1500));

  setIsSubmitted(true);
  setFormData({
    fullName: "",
    email: "",
    phoneNumber: "",
    message: "",
  });

  setTimeout(() => setIsSubmitted(false), 5000);
  setIsSubmitting(false);
};


  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <TopBar />
      <Navbar />

      {/* Enhanced Hero Section */}
      <section className="relative min-h-[92vh] flex items-center pt-28 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <motion.div 
            className="absolute inset-0 bg-cover bg-center"
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            style={{ 
              backgroundImage: "url('https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1920&q=80')",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/95 via-gray-900/85 to-gray-900/75" />
          
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full"
              initial={{ 
                x: Math.random() * window.innerWidth, 
                y: Math.random() * window.innerHeight,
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
        
        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <div className="h-full flex flex-col justify-center">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              
              {/* Left Content */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative z-10"
              >
                <motion.div 
                  className="inline-block mt-4 mb-6 px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  style={{ letterSpacing: '0.15em' }}
                  whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.15)' }}
                >
                  <span className="text-xs font-semibold text-white uppercase">Get In Touch</span>
                </motion.div>
                
                <motion.h1 
                  className="text-5xl md:text-6xl lg:text-7xl font-light text-white mb-6 leading-none relative z-10"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                >
                  Let's Build
                  <motion.span 
                    className="block font-medium mt-3 text-white"
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.7 }}
                  >
                    Something Amazing
                  </motion.span>
                </motion.h1>
                
                <motion.p 
                  className="text-lg md:text-xl text-white/95 leading-relaxed mb-12 max-w-xl relative z-10"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.9 }}
                >
                  Ready to transform your ideas into reality? Our team of experts is here to help you succeed with innovative technology solutions tailored to your needs.
                </motion.p>

                {/* Quick Contact Buttons */}
                <motion.div 
                  className="flex flex-wrap gap-4 mb-12 relative z-10"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 1.1 }}
                >
                  <motion.a
                    href="tel:+919362620620"
                    className="group px-6 py-3 bg-white text-gray-900 font-medium flex items-center gap-2 hover:bg-gray-100 transition-all shadow-lg"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Phone className="w-5 h-5" />
                    <span>Call Vellore</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </motion.a>

                  <motion.a
                    href="tel:+919538537537"
                    className="group px-6 py-3 border-2 border-white/30 backdrop-blur-sm text-white font-medium flex items-center gap-2 hover:bg-white/10 hover:border-white/50 transition-all"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Phone className="w-5 h-5" />
                    <span>Call Tirupati</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </motion.a>
                </motion.div>

                {/* Quick Stats */}
                <motion.div 
                  className="grid grid-cols-2 md:grid-cols-4 gap-6 relative z-10"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 1.3 }}
                >
                  {quickStats.map((stat, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 1.4 + index * 0.1 }}
                      whileHover={{ y: -4 }}
                      className="group"
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                          <stat.icon className="w-5 h-5 text-white" strokeWidth={1.5} />
                        </div>
                      </div>
                      <div className="text-3xl font-light text-white mb-1">{stat.value}</div>
                      <div className="text-sm text-white/80 uppercase tracking-wider">{stat.label}</div>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>

              {/* Right - Quick Contact Card */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="hidden lg:block relative z-10"
              >
                <motion.div 
                  className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 relative overflow-hidden"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Decorative Corner */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/5" style={{ clipPath: 'polygon(100% 0, 0 0, 100% 100%)' }} />
                  
                  <h3 className="text-2xl font-light text-white mb-6 relative z-10">Quick Connect</h3>
                  
                  <div className="space-y-4 relative z-10">
                    <motion.a
                      href="mailto:support@strydotech.com"
                      className="flex items-center gap-4 p-4 bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all group"
                      whileHover={{ x: 8 }}
                    >
                      <div className="w-12 h-12 bg-white/10 flex items-center justify-center flex-shrink-0">
                        <Mail className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-white/70 mb-1">Email Us</p>
                        <p className="text-white font-medium">support@strydotech.com</p>
                      </div>
                      <ArrowUpRight className="w-5 h-5 text-white/50 group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                    </motion.a>

                    <motion.a
                      href="https://www.google.com/maps/place//data=!4m2!3m1!1s0x3bad476bfc8abd7b:0xd4f36af5e1b935dd?source=g.page.share"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-4 bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all group"
                      whileHover={{ x: 8 }}
                    >
                      <div className="w-12 h-12 bg-white/10 flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-white/70 mb-1">Visit Us</p>
                        <p className="text-white font-medium">Vellore & Tirupati</p>
                      </div>
                      <ArrowUpRight className="w-5 h-5 text-white/50 group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                    </motion.a>

                    <motion.div
                      className="flex items-center gap-4 p-4 bg-white/5 border border-white/10"
                    >
                      <div className="w-12 h-12 bg-white/10 flex items-center justify-center flex-shrink-0">
                        <HeadphonesIcon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-white/70 mb-1">Support Hours</p>
                        <p className="text-white font-medium">24/7 Available</p>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form & Info Section */}
      <section className="py-20 md:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            
            {/* Left Column - Contact Info */}
            <motion.div
              ref={ref}
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="lg:col-span-5"
            >
              <div className="lg:sticky lg:top-32">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-6 leading-tight">
                    Our
                    <span className="block font-medium mt-2">Offices</span>
                  </h2>
                  
                  <p className="text-base md:text-lg text-gray-600 mb-12 leading-relaxed">
                    Visit us at our offices or reach out through any of our contact channels. We're always here to help you succeed.
                  </p>
                </motion.div>

                {/* Office Cards */}
                <div className="space-y-6">
                  {offices.map((office, index) => (
                    <OfficeCard key={index} office={office} delay={0.3 + index * 0.2} inView={inView} />
                  ))}
                </div>

                {/* Social Links */}
                <motion.div 
                  className="mt-12 pt-8 border-t border-gray-200"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.9 }}
                >
                  <p className="text-sm font-medium text-gray-900 mb-6 uppercase tracking-wider">
                    Connect With Us
                  </p>
                  <div className="flex gap-4">
                    {socialLinks.map((social, index) => (
                      <SocialLink key={index} social={social} delay={1.0 + index * 0.1} inView={inView} />
                    ))}
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Right Column - Contact Form */}
            <motion.div
              ref={formRef}
              initial={{ opacity: 0, x: 30 }}
              animate={formInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-7"
            >
              <motion.div 
                className="bg-white border border-gray-200 p-8 md:p-12 relative overflow-hidden"
                whileHover={{ boxShadow: "0 20px 60px rgba(0,0,0,0.08)" }}
                transition={{ duration: 0.3 }}
              >
                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-gray-50 opacity-50" style={{ clipPath: 'polygon(100% 0, 0 0, 100% 100%)' }} />
                
                <motion.h3 
                  className="text-3xl md:text-4xl font-light text-gray-900 mb-3 relative"
                  initial={{ opacity: 0, y: 20 }}
                  animate={formInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  Send Us a Message
                </motion.h3>
                
                <motion.p 
                  className="text-base text-gray-600 mb-8 relative"
                  initial={{ opacity: 0, y: 20 }}
                  animate={formInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.5 }}
                >
                  Fill out the form below and we'll get back to you within 24 hours
                </motion.p>

                <AnimatePresence mode="wait">
                  {isSubmitted ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="text-center py-16 relative"
                    >
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                        className="w-24 h-24 bg-green-50 border-2 border-green-500 rounded-full flex items-center justify-center mx-auto mb-6"
                      >
                        <CheckCircle className="w-12 h-12 text-green-600" strokeWidth={2} />
                      </motion.div>
                      <motion.h4 
                        className="text-2xl md:text-3xl font-medium text-gray-900 mb-3"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                      >
                        Thank You!
                      </motion.h4>
                      <motion.p 
                        className="text-base md:text-lg text-gray-600 mb-2"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                      >
                        Your message has been received successfully.
                      </motion.p>
                      <motion.p 
                        className="text-sm text-gray-500"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                      >
                        We'll connect with you within 24 hours.
                      </motion.p>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      className="space-y-6 relative"
                    >
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={formInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.5, delay: 0.6 }}
                      >
                        <label className="block text-sm font-medium text-gray-900 mb-2">
                          Full Name *
                        </label>
                        <motion.div 
                          className="relative group"
                          whileHover={{ scale: 1.005 }}
                          transition={{ duration: 0.2 }}
                        >
                          <input
                            type="text"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleChange}
                            className={`w-full px-4 py-4 pr-12 bg-gray-50 border-2 ${
                              errors.fullName ? 'border-red-500 bg-red-50/50' : 'border-gray-200 focus:border-gray-900'
                            } focus:outline-none focus:bg-white transition-all text-gray-900 placeholder:text-gray-400`}
                            placeholder="Enter your full name"
                          />
                          <User className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-hover:text-gray-600 transition-colors" />
                        </motion.div>
                        <AnimatePresence>
                          {errors.fullName && (
                            <motion.p 
                              initial={{ opacity: 0, x: -10, height: 0 }}
                              animate={{ opacity: 1, x: 0, height: 'auto' }}
                              exit={{ opacity: 0, x: -10, height: 0 }}
                              className="mt-2 text-sm text-red-600 flex items-center gap-2"
                            >
                              <span className="w-1.5 h-1.5 bg-red-600 rounded-full flex-shrink-0" />
                              {errors.fullName}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={formInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.5, delay: 0.7 }}
                      >
                        <label className="block text-sm font-medium text-gray-900 mb-2">
                          Email Address *
                        </label>
                        <motion.div 
                          className="relative group"
                          whileHover={{ scale: 1.005 }}
                          transition={{ duration: 0.2 }}
                        >
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className={`w-full px-4 py-4 pr-12 bg-gray-50 border-2 ${
                              errors.email ? 'border-red-500 bg-red-50/50' : 'border-gray-200 focus:border-gray-900'
                            } focus:outline-none focus:bg-white transition-all text-gray-900 placeholder:text-gray-400`}
                            placeholder="your.email@example.com"
                          />
                          <Mail className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-hover:text-gray-600 transition-colors" />
                        </motion.div>
                        <AnimatePresence>
                          {errors.email && (
                            <motion.p 
                              initial={{ opacity: 0, x: -10, height: 0 }}
                              animate={{ opacity: 1, x: 0, height: 'auto' }}
                              exit={{ opacity: 0, x: -10, height: 0 }}
                              className="mt-2 text-sm text-red-600 flex items-center gap-2"
                            >
                              <span className="w-1.5 h-1.5 bg-red-600 rounded-full flex-shrink-0" />
                              {errors.email}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={formInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.5, delay: 0.8 }}
                      >
                        <label className="block text-sm font-medium text-gray-900 mb-2">
                          Phone Number *
                        </label>
                        <motion.div 
                          className="relative group"
                          whileHover={{ scale: 1.005 }}
                          transition={{ duration: 0.2 }}
                        >
                          <input
                            type="tel"
                            name="phoneNumber"
                            value={formData.phoneNumber}
                            onChange={handleChange}
                            className={`w-full px-4 py-4 pr-12 bg-gray-50 border-2 ${
                              errors.phoneNumber ? 'border-red-500 bg-red-50/50' : 'border-gray-200 focus:border-gray-900'
                            } focus:outline-none focus:bg-white transition-all text-gray-900 placeholder:text-gray-400`}
                            placeholder="10-digit mobile number"
                            maxLength={10}
                          />
                          <Smartphone className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-hover:text-gray-600 transition-colors" />
                        </motion.div>
                        <AnimatePresence>
                          {errors.phoneNumber && (
                            <motion.p 
                              initial={{ opacity: 0, x: -10, height: 0 }}
                              animate={{ opacity: 1, x: 0, height: 'auto' }}
                              exit={{ opacity: 0, x: -10, height: 0 }}
                              className="mt-2 text-sm text-red-600 flex items-center gap-2"
                            >
                              <span className="w-1.5 h-1.5 bg-red-600 rounded-full flex-shrink-0" />
                              {errors.phoneNumber}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={formInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.5, delay: 0.9 }}
                      >
                        <label className="block text-sm font-medium text-gray-900 mb-2">
                          Your Message *
                        </label>
                        <motion.div 
                          className="relative group"
                          whileHover={{ scale: 1.005 }}
                          transition={{ duration: 0.2 }}
                        >
                          <textarea
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            rows="6"
                            className={`w-full px-4 py-4 pr-12 bg-gray-50 border-2 ${
                              errors.message ? 'border-red-500 bg-red-50/50' : 'border-gray-200 focus:border-gray-900'
                            } focus:outline-none focus:bg-white transition-all text-gray-900 resize-none placeholder:text-gray-400`}
                            placeholder="Tell us about your project, requirements, or any questions you have..."
                          />
                          <MessageSquare className="absolute right-4 top-4 w-5 h-5 text-gray-400 group-hover:text-gray-600 transition-colors" />
                        </motion.div>
                        <AnimatePresence>
                          {errors.message && (
                            <motion.p 
                              initial={{ opacity: 0, x: -10, height: 0 }}
                              animate={{ opacity: 1, x: 0, height: 'auto' }}
                              exit={{ opacity: 0, x: -10, height: 0 }}
                              className="mt-2 text-sm text-red-600 flex items-center gap-2"
                            >
                              <span className="w-1.5 h-1.5 bg-red-600 rounded-full flex-shrink-0" />
                              {errors.message}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </motion.div>

                      <motion.button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full px-8 py-5 bg-gray-900 text-white font-medium hover:bg-gray-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 group relative overflow-hidden"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        initial={{ opacity: 0, y: 20 }}
                        animate={formInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.5, delay: 1.0 }}
                      >
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-gray-800 to-gray-900"
                          initial={{ x: '-100%' }}
                          whileHover={{ x: 0 }}
                          transition={{ duration: 0.3 }}
                        />
                        <span className="relative z-10">
                          {isSubmitting ? (
                            <div className="flex items-center gap-3">
                              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                              <span>Sending Message...</span>
                            </div>
                          ) : (
                            <div className="flex items-center gap-3">
                              <span>Send Message</span>
                              <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </div>
                          )}
                        </span>
                      </motion.button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            ref={mapRef}
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={mapInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <motion.div 
              className="inline-flex items-center gap-3 mb-6"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={mapInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="w-12 h-px bg-gray-900" />
              <span className="text-xs font-semibold text-gray-900 uppercase tracking-wider">
                Locations
              </span>
              <div className="w-12 h-px bg-gray-900" />
            </motion.div>
            
            <motion.h2 
              className="text-4xl md:text-5xl font-light text-gray-900 mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={mapInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Find Us Here
            </motion.h2>
            
            <motion.p 
              className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={mapInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Visit our offices for a face-to-face consultation
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {offices.map((office, index) => (
              <MapCard key={index} office={office} delay={index * 0.2} inView={mapInView} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

const OfficeCard = ({ office, delay, inView }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.6 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="bg-white border-2 border-gray-200 p-6 md:p-8 group relative overflow-hidden"
      style={{
        boxShadow: isHovered ? '0 20px 60px rgba(0,0,0,0.12)' : '0 2px 8px rgba(0,0,0,0.04)'
      }}
    >
      {/* Animated Background Accent */}
      <motion.div
        className="absolute top-0 left-0 w-2 h-full bg-gray-900"
        animate={{
          scaleY: isHovered ? 1 : 0,
        }}
        transition={{ duration: 0.4 }}
        style={{ originY: 0 }}
      />

      <motion.div
        className="relative pl-4"
        animate={{ x: isHovered ? 4 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex items-start gap-4 mb-6">
          <motion.div 
            className="w-12 h-12 bg-gray-900 flex items-center justify-center flex-shrink-0"
            animate={{
              scale: isHovered ? 1.1 : 1,
              rotate: isHovered ? 5 : 0
            }}
            transition={{ duration: 0.3 }}
          >
            <Building2 className="w-6 h-6 text-white" strokeWidth={1.5} />
          </motion.div>
          <h3 className="text-xl md:text-2xl font-light text-gray-900 leading-tight pt-2">
            {office.name}
          </h3>
        </div>

        <div className="space-y-4 text-sm md:text-base text-gray-600">
          <motion.div 
            className="flex gap-3"
            animate={{ x: isHovered ? 4 : 0 }}
            transition={{ duration: 0.3, delay: 0.05 }}
          >
            <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5 text-gray-400" strokeWidth={1.5} />
            <p className="leading-relaxed">{office.address}</p>
          </motion.div>
          
          <motion.div 
            className="flex gap-3"
            animate={{ x: isHovered ? 4 : 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            <Phone className="w-5 h-5 flex-shrink-0 mt-0.5 text-gray-400" strokeWidth={1.5} />
            <div>
              {office.phones.map((phone, i) => (
                <a 
                  key={i} 
                  href={`tel:${phone}`} 
                  className="block hover:text-gray-900 transition-colors font-medium"
                >
                  {phone}
                </a>
              ))}
              <span className="text-gray-500 text-sm block mt-1">{office.landline}</span>
            </div>
          </motion.div>

          <motion.div 
            className="flex gap-3"
            animate={{ x: isHovered ? 4 : 0 }}
            transition={{ duration: 0.3, delay: 0.15 }}
          >
            <Mail className="w-5 h-5 flex-shrink-0 mt-0.5 text-gray-400" strokeWidth={1.5} />
            <div>
              {office.emails.map((email, i) => (
                <a 
                  key={i} 
                  href={`mailto:${email}`} 
                  className="block hover:text-gray-900 transition-colors"
                >
                  {email}
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.a
          href={office.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm md:text-base font-medium text-gray-900 mt-6 pt-6 border-t border-gray-200 group/link"
          animate={{ x: isHovered ? 8 : 0 }}
          transition={{ duration: 0.3 }}
          whileHover={{ gap: 12 }}
        >
          <span>View on Map</span>
          <ArrowUpRight className="w-5 h-5 group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" strokeWidth={2} />
        </motion.a>
      </motion.div>
    </motion.div>
  );
};

const SocialLink = ({ social, delay, inView }) => {
  const [isHovered, setIsHovered] = useState(false);
  const Icon = social.icon;

  return (
    <motion.a
      href={social.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ delay, duration: 0.4 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="w-12 h-12 border-2 border-gray-200 flex items-center justify-center bg-white hover:bg-gray-900 hover:border-gray-900 transition-all group relative overflow-hidden"
      whileHover={{ y: -6, scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <motion.div
        className="absolute inset-0 bg-gray-900"
        initial={{ scale: 0 }}
        animate={{ scale: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      />
      <Icon className="w-5 h-5 text-gray-600 group-hover:text-white transition-colors relative z-10" strokeWidth={1.5} />
    </motion.a>
  );
};

const MapCard = ({ office, delay, inView }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.6 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="bg-white border-2 border-gray-200 overflow-hidden group"
      style={{
        boxShadow: isHovered ? '0 20px 60px rgba(0,0,0,0.15)' : '0 2px 8px rgba(0,0,0,0.04)'
      }}
    >
      <div className="h-80 relative overflow-hidden">
        <motion.iframe
          src={office.mapEmbed}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="grayscale"
          animate={{
            filter: isHovered ? 'grayscale(0%)' : 'grayscale(100%)',
            scale: isHovered ? 1.05 : 1
          }}
          transition={{ duration: 0.5 }}
        />
        
        {/* Hover Overlay */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        />
      </div>
      
      <motion.div 
        className="p-6 border-t-2 border-gray-200"
        animate={{
          borderColor: isHovered ? '#111827' : '#e5e7eb'
        }}
        transition={{ duration: 0.3 }}
      >
        <h3 className="text-xl md:text-2xl font-light text-gray-900 mb-3">{office.name}</h3>
        
        <motion.a
          href={office.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm md:text-base font-medium text-gray-600 hover:text-gray-900 transition-colors group/link"
          whileHover={{ x: 4 }}
        >
          <Globe className="w-5 h-5" strokeWidth={1.5} />
          <span>Open in Google Maps</span>
          <ExternalLink className="w-4 h-4 group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
        </motion.a>
      </motion.div>
    </motion.div>
  );
};

const Contact = ContactDesign1;
export default Contact;