/*
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle, Sparkles } from 'lucide-react';

const HeroDesign4 = () => {
  const navigate = useNavigate();
  
  // Typewriter effect
  const words = ["Innovation", "Excellence", "Growth", "Success"];
  const [currentWord, setCurrentWord] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const word = words[currentWord];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(word.substring(0, displayText.length + 1));
        if (displayText === word) {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      } else {
        setDisplayText(word.substring(0, displayText.length - 1));
        if (displayText === "") {
          setIsDeleting(false);
          setCurrentWord((prev) => (prev + 1) % words.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentWord]);

  const benefits = [
    "Enterprise-grade security standards",
    "Scalable cloud infrastructure",
    "24/7 dedicated support team",
    "Agile delivery methodology"
  ];

  const userAvatars = [
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80", // Woman
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80", // Man
    "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=150&q=80", // Woman
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&q=80", // Man
    "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80"  // Woman
  ];

  return (
    <section className="relative min-h-screen flex items-center bg-gray-50 pt-20 overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full py-16 md:py-24">
        
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-block mb-6"
            >
              <div className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-full">
                <Sparkles className="w-4 h-4 text-gray-900" />
                <span className="text-xs font-semibold text-gray-900 uppercase tracking-wide" style={{ letterSpacing: '0.1em' }}>
                  Trusted Since 2015
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-light text-gray-900 leading-tight mb-4">
                Driving Digital
                <span className="block font-semibold mt-3 min-h-[1.2em]">
                  <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                    {displayText}
                  </span>
                  <motion.span
                    className="inline-block w-1 h-14 sm:h-16 lg:h-20 bg-gray-900 ml-1"
                    animate={{ opacity: [1, 0] }}
                    transition={{ duration: 0.8, repeat: Infinity }}
                  />
                </span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-base md:text-lg text-gray-600 mb-8 leading-relaxed max-w-xl"
            >
              Transform your business with cutting-edge technology solutions. We deliver innovative web, mobile, and cloud applications that drive measurable results.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="space-y-3 mb-10"
            >
              {benefits.map((benefit, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + i * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle className="w-5 h-5 text-gray-900 flex-shrink-0 mt-0.5" strokeWidth={2} />
                  <span className="text-sm md:text-base text-gray-700 font-normal">
                    {benefit}
                  </span>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
              className="flex flex-wrap gap-4 mb-10"
            >
              <motion.button
                onClick={() => document.getElementById('expertise')?.scrollIntoView({ behavior: 'smooth' })}
                className="group px-8 py-4 bg-gray-900 text-white font-medium text-sm rounded-lg flex items-center gap-2 shadow-lg shadow-gray-900/20"
                whileHover={{ scale: 1.05, boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)' }}
                whileTap={{ scale: 0.95 }}
              >
                Get Started Free
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" strokeWidth={2.5} />
              </motion.button>

              <motion.button
                onClick={() => navigate('/contact')}
                className="px-8 py-4 bg-white text-gray-900 font-medium text-sm rounded-lg border-2 border-gray-300"
                whileHover={{ scale: 1.05, borderColor: '#111827' }}
                whileTap={{ scale: 0.95 }}
              >
                Book Consultation
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.4 }}
              className="flex flex-col sm:flex-row sm:items-center gap-4 pt-8 border-t border-gray-200"
            >
              
              <div className="flex -space-x-3">
                {userAvatars.map((avatar, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.5 + i * 0.1 }}
                    className="relative"
                  >
                    <img
                      src={avatar}
                      alt={`Client ${i + 1}`}
                      className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border-3 border-gray-50 object-cover"
                    />
                  </motion.div>
                ))}
              </div>
              
              <div>
                <div className="text-base font-semibold text-gray-900">500+ Happy Clients</div>
                <div className="text-sm text-gray-600">Join successful businesses worldwide</div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden lg:block relative"
          >
            <div className="grid grid-cols-2 gap-4">
              
              <motion.div
                className="col-span-2 h-64 rounded-2xl overflow-hidden bg-gray-200 relative group"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80"
                  alt="Team collaboration"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-6 left-6 text-white">
                  <div className="text-4xl font-light mb-1">500+</div>
                  <div className="text-sm font-medium">Projects Delivered</div>
                </div>
              </motion.div>

              <motion.div
                className="h-48 rounded-2xl overflow-hidden bg-gray-200 relative group"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <img
                  src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&q=80"
                  alt="Development"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gray-900/20" />
              </motion.div>

              <motion.div
                className="h-48 rounded-2xl overflow-hidden bg-gray-200 relative group"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <img
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80"
                  alt="Analytics"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gray-900/20" />
              </motion.div>
            </div>

            <motion.div
              className="absolute -top-4 -right-4 bg-white rounded-2xl p-6 shadow-2xl border border-gray-100"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gray-900 rounded-xl flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-white" strokeWidth={2} />
                </div>
                <div>
                  <div className="text-3xl font-light text-gray-900">98%</div>
                  <div className="text-xs text-gray-600 font-medium uppercase tracking-wide">Success Rate</div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="lg:hidden"
          >
            <div className="rounded-2xl overflow-hidden bg-gray-200 relative h-64 sm:h-80">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80"
                alt="Team collaboration"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-6 left-6 text-white">
                <div className="text-4xl sm:text-5xl font-light mb-2">500+</div>
                <div className="text-sm font-medium">Projects Delivered Worldwide</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="bg-white border border-gray-200 rounded-xl p-6 text-center">
                <div className="text-3xl font-light text-gray-900 mb-1">98%</div>
                <div className="text-xs text-gray-600 font-medium uppercase tracking-wide">Success Rate</div>
              </div>
              <div className="bg-white border border-gray-200 rounded-xl p-6 text-center">
                <div className="text-3xl font-light text-gray-900 mb-1">24/7</div>
                <div className="text-xs text-gray-600 font-medium uppercase tracking-wide">Support</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroDesign4;

*/
import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle, Award, TrendingUp } from 'lucide-react';

// HERO DESIGN 1: Minimalist Split Screen with Background - Refined & Sophisticated
const HeroDesign1 = () => {
  const navigate = useNavigate();

  const stats = [
    { value: "500+", label: "Projects Delivered" },
    { value: "98%", label: "Client Satisfaction" },
    { value: "50+", label: "Expert Team" },
    { value: "24/7", label: "Support" }
  ];

  return (
    <section className="relative min-h-screen flex items-center bg-gray-50 pt-20 overflow-hidden">
      
      {/* Background Image with Strong Overlay */}
      <div className="absolute inset-0 z-0">
        <div 
          className="w-full h-full bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80)',
          }}
        >
          {/* Strong white overlay for text visibility on gray-50 */}
          <div className="absolute inset-0 bg-gray-50/98" />
        </div>
      </div>

      {/* Subtle Grid Background */}
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute inset-0" 
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.02) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(0,0,0,0.02) 1px, transparent 1px)`,
            backgroundSize: '64px 64px'
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full py-16 md:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-flex items-center gap-3 mb-8"
            >
              <div className="h-px w-12 bg-white" />
              <span className="text-xs font-semibold text-white uppercase tracking-wider" style={{ letterSpacing: '0.15em' }}>
                Trusted Excellence
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-light text-white leading-none mb-6"
            >
              Transform Your
              <span className="block font-semibold mt-3">Digital Future</span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-base md:text-lg text-white mb-10 leading-relaxed max-w-xl"
            >
              Enterprise-grade software solutions, innovative applications, and scalable cloud services engineered for sustainable business growth.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="flex flex-wrap gap-4 mb-12"
            >
              <motion.button
                onClick={() => document.getElementById('expertise')?.scrollIntoView({ behavior: 'smooth' })}
                className="group px-8 py-4 bg-gray-900 text-white font-medium text-sm transition-all duration-300 relative overflow-hidden shadow-lg"
                whileHover={{ scale: 1.05, y: -2, boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.3)' }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="relative z-10 flex items-center gap-2">
                  Explore Services
                  <motion.div
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <ArrowRight className="w-4 h-4" strokeWidth={2} />
                  </motion.div>
                </span>
                <motion.div
                  className="absolute inset-0 bg-gray-800"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.button>

              <motion.button
                onClick={() => navigate('/contact')}
                className="px-8 py-4 bg-white text-gray-900 font-medium text-sm border-2 border-gray-300 transition-all duration-300 shadow-md hover:shadow-lg hover:border-gray-900"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                Contact Us
              </motion.button>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="flex flex-wrap items-center gap-4 md:gap-6 text-sm text-white"
            >
              <motion.div 
                className="flex items-center gap-2 cursor-pointer"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                <CheckCircle className="w-4 h-4 text-indigo-600" strokeWidth={3} />
                <span>500+ Companies</span>
              </motion.div>
              <div className="h-4 w-px bg-gray-300 hidden sm:block" />
              <motion.div 
                className="flex items-center gap-2 cursor-pointer"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                <Award className="w-4 h-4 text-indigo-600" strokeWidth={3} />
                <span>98% Satisfaction</span>
              </motion.div>
              <div className="h-4 w-px bg-gray-300 hidden sm:block" />
              <motion.div 
                className="flex items-center gap-2 cursor-pointer"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                <TrendingUp className="w-4 h-4 text-indigo-600" strokeWidth={3} />
                <span>Industry Leading</span>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right: Elegant Stats Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden lg:block"
          >
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.1, duration: 0.6 }}
                  className="group bg-white border border-gray-200 p-8 transition-all duration-300 hover:border-gray-900 hover:shadow-xl cursor-pointer"
                  whileHover={{ y: -6, scale: 1.02 }}
                >
                  <div className="text-5xl font-light text-gray-900 mb-3 leading-none transition-transform duration-300 group-hover:scale-105">
                    {stat.value}
                  </div>
                  <div className="text-sm font-medium text-gray-600 uppercase tracking-wide group-hover:text-gray-900 transition-colors duration-300" style={{ letterSpacing: '0.05em' }}>
                    {stat.label}
                  </div>
                  
                  {/* Accent Line */}
                  <motion.div
                    className="h-0.5 bg-gray-900 mt-6"
                    initial={{ width: 0 }}
                    whileHover={{ width: '100%' }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.div>
              ))}
            </div>

            {/* Decorative Element */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="h-1 bg-gray-900 mt-8 w-32"
              style={{ originX: 0 }}
            />
          </motion.div>

          {/* Mobile Stats - Below content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="lg:hidden grid grid-cols-2 gap-4"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + i * 0.1, duration: 0.6 }}
                className="bg-white border border-gray-200 p-6 text-center hover:border-gray-900 hover:shadow-lg transition-all duration-300"
                whileHover={{ y: -4, scale: 1.02 }}
              >
                <div className="text-4xl font-light text-gray-900 mb-2 leading-none">
                  {stat.value}
                </div>
                <div className="text-xs font-medium text-gray-600 uppercase tracking-wide">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Floating Elements - Subtle */}
      <motion.div
        className="hidden xl:block absolute top-1/4 right-1/4 w-2 h-2 bg-gray-900 rounded-full"
        animate={{
          y: [0, -20, 0],
          opacity: [0.2, 0.5, 0.2]
        }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      <motion.div
        className="hidden xl:block absolute bottom-1/3 right-1/3 w-1.5 h-1.5 bg-gray-900 rounded-full"
        animate={{
          y: [0, 20, 0],
          opacity: [0.3, 0.6, 0.3]
        }}
        transition={{ duration: 5, repeat: Infinity, delay: 1 }}
      />
    </section>
  );
};

export default HeroDesign1;