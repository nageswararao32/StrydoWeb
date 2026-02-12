import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  Shield, Zap, Users, Award, Rocket, Globe, Lock, TrendingUp
} from 'lucide-react';

export const SplitRevealFeatures = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const features = [
    { icon: Shield, title: "Enterprise Security", desc: "Bank-grade encryption with SOC2 compliance and advanced threat protection", gradient: "from-blue-600 to-cyan-600", color: "#3b82f6" },
    { icon: Zap, title: "Lightning Fast", desc: "99.99% uptime guaranteed with global CDN infrastructure", gradient: "from-purple-600 to-pink-600", color: "#a855f7" },
    { icon: Rocket, title: "Instant Deploy", desc: "Launch in minutes with zero configuration required", gradient: "from-orange-600 to-red-600", color: "#f97316" },
    { icon: Globe, title: "Global Network", desc: "200+ edge locations across 6 continents worldwide", gradient: "from-green-600 to-emerald-600", color: "#10b981" },
    { icon: Users, title: "24/7 Support", desc: "Expert technical team always available for assistance", gradient: "from-indigo-600 to-blue-600", color: "#6366f1" },
    { icon: Lock, title: "Auto Compliance", desc: "HIPAA, GDPR, and SOC2 certified infrastructure", gradient: "from-rose-600 to-pink-600", color: "#f43f5e" },
    { icon: TrendingUp, title: "Smart Analytics", desc: "AI-powered insights for data-driven business decisions", gradient: "from-teal-600 to-cyan-600", color: "#14b8a6" },
    { icon: Award, title: "Industry Leader", desc: "Trusted by Fortune 500 companies and enterprises", gradient: "from-amber-600 to-yellow-600", color: "#f59e0b" },
  ];

  const leftFeatures = features.slice(0, 4);
  const rightFeatures = features.slice(4, 8);

  return (
    <section className="bg-gray-50 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          className="text-center mb-12 md:mb-20 lg:mb-24"
        >

          <motion.div
            className="inline-block mb-4 px-4 py-1.5 bg-white border border-gray-200"
             initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            style={{ letterSpacing: '0.15em' }}
          >
            <span className="text-xs font-semibold text-gray-900 uppercase">Our Core Features</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-gray-900 mb-4 leading-tight"
          >
            Enterprise-Grade
            <span className="block font-normal mt-2">Technology Stack</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-base md:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
          >
            Eight core capabilities that power industry-leading performance and reliability
          </motion.p>
        </motion.div>

        {/* Desktop View - Split Layout with Lines */}
        <div className="hidden lg:flex gap-12 xl:gap-16 items-center relative">
          {/* SVG Layer for Connection Lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 1 }}>
            <defs>
              {features.map((feature, i) => (
                <linearGradient key={i} id={`line-gradient-${i}`} x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor={feature.color} stopOpacity="0.15" />
                  <stop offset="50%" stopColor={feature.color} stopOpacity={hoveredIndex === i ? "0.6" : "0.3"} />
                  <stop offset="100%" stopColor={feature.color} stopOpacity="0.15" />
                </linearGradient>
              ))}
            </defs>

            {/* Left side connections */}
            {leftFeatures.map((feature, i) => {
              const yPos = 120 + (i * 180);
              const isHovered = hoveredIndex === i;
              return (
                <g key={`left-${i}`}>
                  <motion.line
                    x1="33%"
                    y1={yPos}
                    x2="50%"
                    y2="50%"
                    stroke={`url(#line-gradient-${i})`}
                    strokeWidth={isHovered ? "2.5" : "1.5"}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: inView ? 1 : 0 }}
                    transition={{ duration: 1, delay: i * 0.1 }}
                  />
                  <motion.circle
                    cx="33%"
                    cy={yPos}
                    r={isHovered ? "4" : "2.5"}
                    fill={feature.color}
                    initial={{ scale: 0 }}
                    animate={{ scale: inView ? 1 : 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  />
                </g>
              );
            })}

            {/* Right side connections */}
            {rightFeatures.map((feature, i) => {
              const actualIndex = i + 4;
              const yPos = 120 + (i * 180);
              const isHovered = hoveredIndex === actualIndex;
              return (
                <g key={`right-${i}`}>
                  <motion.line
                    x1="50%"
                    y1="50%"
                    x2="67%"
                    y2={yPos}
                    stroke={`url(#line-gradient-${actualIndex})`}
                    strokeWidth={isHovered ? "2.5" : "1.5"}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: inView ? 1 : 0 }}
                    transition={{ duration: 1, delay: i * 0.1 }}
                  />
                  <motion.circle
                    cx="67%"
                    cy={yPos}
                    r={isHovered ? "4" : "2.5"}
                    fill={feature.color}
                    initial={{ scale: 0 }}
                    animate={{ scale: inView ? 1 : 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  />
                </g>
              );
            })}
          </svg>

          {/* Left Column */}
          <div className="flex-1 space-y-5" style={{ zIndex: 10 }}>
            {leftFeatures.map((feature, i) => {
              const isHovered = hoveredIndex === i;

              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -100 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  onMouseEnter={() => setHoveredIndex(i)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  <motion.div
                    animate={{
                      x: isHovered ? 8 : 0,
                      scale: isHovered ? 1.01 : 1,
                    }}
                    transition={{ duration: 0.3 }}
                    className="relative bg-white p-8 rounded-lg border border-gray-200 cursor-pointer flex items-center gap-6 group"
                    style={{
                      boxShadow: isHovered ? `0 8px 32px ${feature.color}15` : '0 1px 3px rgba(0,0,0,0.05)',
                      transition: 'box-shadow 0.3s ease'
                    }}
                  >
                    <motion.div
                      animate={{
                        scale: isHovered ? 1.1 : 1,
                      }}
                      transition={{ duration: 0.3 }}
                      className={`w-14 h-14 bg-gradient-to-br ${feature.gradient} rounded-lg flex items-center justify-center flex-shrink-0`}
                    >
                      <feature.icon className="w-7 h-7 text-white" strokeWidth={2} />
                    </motion.div>

                    <div className="flex-1 min-w-0">
                      <h3 className="text-xl lg:text-2xl font-normal text-gray-900 mb-1.5 leading-tight">
                        {feature.title}
                      </h3>
                      <p className="text-sm lg:text-base text-gray-600 leading-relaxed">
                        {feature.desc}
                      </p>
                    </div>

                    <motion.div
                      animate={{
                        opacity: isHovered ? 1 : 0,
                        scaleY: isHovered ? 1 : 0,
                      }}
                      transition={{ duration: 0.3 }}
                      className={`absolute right-0 top-0 bottom-0 w-0.5 bg-gradient-to-b ${feature.gradient} rounded-r-lg origin-top`}
                    />
                  </motion.div>
                </motion.div>
              );
            })}
          </div>

          {/* Center Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="relative flex-shrink-0"
            style={{ zIndex: 20 }}
          >
            <motion.div
              animate={{
                rotate: [0, 360],
              }}
              transition={{
                duration: 40,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-0 -m-8 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 rounded-full opacity-10 blur-3xl"
            />

            <div className="relative w-56 h-56 rounded-full bg-white flex items-center justify-center p-10 border border-gray-200" style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.06)' }}>
              <img
                src="https://media.glassdoor.com/sqll/4336408/strydo-technologies-squarelogo-1638966170985.png"
                alt="Strydo Technologies"
                className="w-full h-full object-contain"
              />
            </div>
          </motion.div>

          {/* Right Column */}
          <div className="flex-1 space-y-5" style={{ zIndex: 10 }}>
            {rightFeatures.map((feature, i) => {
              const actualIndex = i + 4;
              const isHovered = hoveredIndex === actualIndex;

              return (
                <motion.div
                  key={actualIndex}
                  initial={{ opacity: 0, x: 100 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  onMouseEnter={() => setHoveredIndex(actualIndex)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  <motion.div
                    animate={{
                      x: isHovered ? -8 : 0,
                      scale: isHovered ? 1.01 : 1,
                    }}
                    transition={{ duration: 0.3 }}
                    className="relative bg-white p-8 rounded-lg border border-gray-200 cursor-pointer flex items-center gap-6 group"
                    style={{
                      boxShadow: isHovered ? `0 8px 32px ${feature.color}15` : '0 1px 3px rgba(0,0,0,0.05)',
                      transition: 'box-shadow 0.3s ease'
                    }}
                  >
                    <div className="flex-1 text-right min-w-0">
                      <h3 className="text-xl lg:text-2xl font-normal text-gray-900 mb-1.5 leading-tight">
                        {feature.title}
                      </h3>
                      <p className="text-sm lg:text-base text-gray-600 leading-relaxed">
                        {feature.desc}
                      </p>
                    </div>

                    <motion.div
                      animate={{
                        scale: isHovered ? 1.1 : 1,
                      }}
                      transition={{ duration: 0.3 }}
                      className={`w-14 h-14 bg-gradient-to-br ${feature.gradient} rounded-lg flex items-center justify-center flex-shrink-0`}
                    >
                      <feature.icon className="w-7 h-7 text-white" strokeWidth={2} />
                    </motion.div>

                    <motion.div
                      animate={{
                        opacity: isHovered ? 1 : 0,
                        scaleY: isHovered ? 1 : 0,
                      }}
                      transition={{ duration: 0.3 }}
                      className={`absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b ${feature.gradient} rounded-l-lg origin-top`}
                    />
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Mobile/Tablet View */}
        <div className="lg:hidden">
          <div className="space-y-4">
            {features.map((feature, i) => {
              const isHovered = hoveredIndex === i;

              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: i * 0.05, duration: 0.5 }}
                  onTouchStart={() => setHoveredIndex(i)}
                  onTouchEnd={() => setHoveredIndex(null)}
                  onMouseEnter={() => setHoveredIndex(i)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  <motion.div
                    animate={{
                      scale: isHovered ? 1.01 : 1,
                    }}
                    transition={{ duration: 0.2 }}
                    className="relative bg-white p-5 sm:p-6 rounded-lg border border-gray-200 cursor-pointer"
                    style={{
                      boxShadow: isHovered ? `0 8px 32px ${feature.color}15` : '0 1px 3px rgba(0,0,0,0.05)',
                      transition: 'box-shadow 0.3s ease'
                    }}
                  >
                    <div className="flex items-start gap-4 sm:gap-5">
                      <motion.div
                        animate={{
                          scale: isHovered ? 1.1 : 1,
                        }}
                        transition={{ duration: 0.3 }}
                        className={`w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br ${feature.gradient} rounded-lg flex items-center justify-center flex-shrink-0`}
                      >
                        <feature.icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" strokeWidth={2} />
                      </motion.div>

                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg sm:text-xl font-normal text-gray-900 mb-1.5 leading-tight">
                          {feature.title}
                        </h3>
                        <p className="text-sm text-gray-600 leading-relaxed">
                          {feature.desc}
                        </p>
                      </div>
                    </div>

                    <motion.div
                      animate={{
                        opacity: isHovered ? 1 : 0,
                        scaleY: isHovered ? 1 : 0,
                      }}
                      transition={{ duration: 0.3 }}
                      className={`absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b ${feature.gradient} rounded-l-lg origin-top`}
                    />

                    <motion.div
                      animate={{
                        opacity: isHovered ? 1 : 0,
                        scaleX: isHovered ? 1 : 0,
                      }}
                      transition={{ duration: 0.3 }}
                      className={`absolute left-0 right-0 bottom-0 h-0.5 bg-gradient-to-r ${feature.gradient} rounded-b-lg origin-left`}
                    />
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SplitRevealFeatures;