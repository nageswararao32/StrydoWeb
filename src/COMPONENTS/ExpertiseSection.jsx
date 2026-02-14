// DESIGN 9: Asymmetric Overlap Layout with Mobile Support
import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Smartphone, Globe, TrendingUp, Code, Database, Cloud, Zap, Boxes, Cpu, ArrowUpRight } from 'lucide-react';

const ExpertiseDesign = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });
  const [activeIndex, setActiveIndex] = useState(null);

  const expertiseData = [
    {
      title: "Android App Development",
      description: "Custom mobile solutions built by expert teams for startups, enterprises, and consumer applications.",
      icon: Smartphone,
      bgImage: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1200&q=80",
      features: ["Native Development", "Cross-Platform Apps", "UI/UX Design", "App Store Deployment"],
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      title: "Website Development",
      description: "Enterprise-grade web applications and custom digital experiences built with modern frameworks.",
      icon: Globe,
      bgImage: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=1200&q=80",
      features: ["Responsive Design", "Progressive Web Apps", "E-Commerce Solutions", "CMS Integration"],
      gradient: "from-purple-500 to-pink-500"
    },
    {
      title: "Digital Marketing",
      description: "Data-driven marketing strategies that drive measurable business growth through targeted campaigns.",
      icon: TrendingUp,
      bgImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80",
      features: ["SEO Optimization", "Social Media Marketing", "Content Strategy", "Analytics & Reporting"],
      gradient: "from-orange-500 to-red-500"
    },
    {
      title: "Software Development",
      description: "Reliable, scalable solutions for any platform, browser, or device leveraging latest technology.",
      icon: Code,
      bgImage: "https://media.istockphoto.com/id/2244276959/photo/ai-concepts-for-developers-who-are-integrating-ai-into-their-applications-to-enable-users-to.jpg?s=612x612&w=0&k=20&c=FJd8kGq9h4dhFKbLJ9iGV1-B_8oFhqeveqfpN5dbXbM=",
      features: ["Custom Software", "API Development", "System Integration", "Legacy Modernization"],
      gradient: "from-green-500 to-emerald-500"
    },
    {
      title: "ERP Solutions",
      description: "Comprehensive enterprise resource planning systems designed to streamline operations.",
      icon: Database,
      bgImage: "https://media.istockphoto.com/id/2203186560/vector/business-process-automation-management-technology-driven-strategy-illustration-with-gears.jpg?s=612x612&w=0&k=20&c=0jU6VLmOdFBxJQdZLNw3F27h7OZbUVrHYc4h6XOK6aQ=",
      features: ["Business Process Automation", "Inventory Management", "Financial Planning", "HR Management"],
      gradient: "from-indigo-500 to-blue-500"
    },
    {
      title: "AWS Cloud Services",
      description: "Expert cloud infrastructure providing scalable, secure, and cost-effective deployment.",
      icon: Cloud,
      bgImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgXckeaz6Q9BWq6SiMLs4OgTh2sByzu42ftw&s",
      features: ["Cloud Migration", "Infrastructure Setup", "Cost Optimization", "24/7 Support"],
      gradient: "from-cyan-500 to-blue-500"
    },
    {
      title: "DevOps Services",
      description: "Accelerate delivery with CI/CD pipelines, infrastructure automation, and continuous integration.",
      icon: Zap,
      bgImage: "https://media.istockphoto.com/id/2194211228/vector/ci-cd-process-involves-code-testing-and-deployment-key-objects-code.jpg?s=612x612&w=0&k=20&c=0OX5NA_3fLK_7PwUgo4JBdxUpQMlGBjAoNgR11V6YFA=",
      features: ["CI/CD Pipelines", "Infrastructure as Code", "Monitoring & Logging", "Automated Testing"],
      gradient: "from-yellow-500 to-orange-500"
    },
    {
      title: "Docker Solutions",
      description: "Modernize applications with containerization technology for improved portability.",
      icon: Boxes,
      bgImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYsTI5GdMLUlAAwOwle2E__S6dWPodre7Aag&s",
      features: ["Container Orchestration", "Image Management", "Multi-Cloud Deploy", "Security Scanning"],
      gradient: "from-teal-500 to-green-500"
    },
    {
      title: "IoT Solutions",
      description: "Connect physical and digital ecosystems with intelligent solutions transforming data.",
      icon: Cpu,
      bgImage: "https://media.istockphoto.com/id/1259139097/photo/autonomous-car-sensor-system-concept-for-safety-of-driverless-mode-car-control.jpg?s=612x612&w=0&k=20&c=i2t-EueVUH7VxWIzWsRB3Op71Wo_JWS0ITbh8KIFEuo=",
      features: ["Device Connectivity", "Real-Time Analytics", "Edge Computing", "Predictive Maintenance"],
      gradient: "from-pink-500 to-purple-500"
    }
  ];

  return (
    <section ref={ref} id="expertise" className="py-4 md:py-4 lg:py-4 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-20 lg:mb-28"
        >
          <motion.div
            className="inline-block mb-4 px-4 py-1.5 bg-white border border-gray-200 shadow-sm"
            style={{ letterSpacing: '0.1em' }}
          >
            <span className="text-xs font-semibold text-gray-900 uppercase">Our Expertise</span>
          </motion.div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-gray-900 mb-4 md:mb-6 leading-none px-4">
            Technology Solutions
          </h2>
          
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed px-4">
            Nine core capabilities designed to transform your business through innovative technology.
          </p>
        </motion.div>

        {/* Asymmetric Overlap Layout */}
        <div className="space-y-6 md:space-y-8 lg:space-y-12">
          {expertiseData.map((item, index) => {
            const isActive = activeIndex === index;
            const isOdd = index % 2 !== 0;
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.08, duration: 0.7 }}
                onMouseEnter={() => setActiveIndex(index)}
                onMouseLeave={() => setActiveIndex(null)}
                className={`relative ${isOdd ? 'lg:ml-12' : 'lg:mr-12'}`}
              >
                <motion.div
                  animate={{
                    y: isActive ? -8 : 0
                  }}
                  transition={{ duration: 0.5 }}
                  className={`relative bg-white border border-gray-200 overflow-hidden ${isActive ? 'shadow-2xl' : 'shadow-md'} transition-shadow duration-500`}
                >
                  <div className="grid lg:grid-cols-5">
                    
                    {/* Image Section - Takes 3 columns on desktop */}
                    <div className={`lg:col-span-3 relative overflow-hidden ${isOdd ? 'lg:order-2' : ''}`}>
                      <div className="relative h-64 sm:h-80 lg:h-full min-h-[400px]">
                        <motion.div
                          className="absolute inset-0 bg-cover bg-center"
                          style={{ backgroundImage: `url(${item.bgImage})` }}
                          animate={{
                            scale: isActive ? 1.1 : 1,
                          }}
                          transition={{ duration: 0.8 }}
                        />
                        <motion.div 
                          className="absolute inset-0 bg-gradient-to-br from-black/50 to-black/70"
                          animate={{
                            opacity: isActive ? 0.8 : 0.6
                          }}
                        />
                        
                        {/* Overlay Content */}
                        <div className="absolute inset-0 p-6 sm:p-8 lg:p-12 flex flex-col justify-between">
                          
                          {/* Top: Number Badge */}
                          <div className="flex justify-between items-start">
                            <motion.div
                              initial={{ opacity: 0 }}
                              animate={inView ? { opacity: 0.3 } : {}}
                              transition={{ delay: index * 0.08 + 0.3 }}
                              className="text-8xl sm:text-9xl lg:text-[10rem] font-light text-white leading-none"
                            >
                              
                            </motion.div>
                            
                            {/* Icon */}
                            <motion.div
                              animate={{
                                rotate: isActive ? 360 : 0,
                                scale: isActive ? 1.15 : 1
                              }}
                              transition={{ duration: 0.8 }}
                              className={`w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20 bg-gradient-to-br ${item.gradient} flex items-center justify-center`}
                            >
                              <item.icon className="w-7 h-7 sm:w-8 sm:h-8 lg:w-10 lg:h-10 text-white" strokeWidth={1.5} />
                            </motion.div>
                          </div>

                          {/* Bottom: Title on Image */}
                          <div>
                            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-light text-white leading-tight mb-2">
                              {item.title}
                            </h3>
                            <motion.div
                              className={`h-1 bg-gradient-to-r ${item.gradient}`}
                              animate={{
                                width: isActive ? '120px' : '60px'
                              }}
                              transition={{ duration: 0.5 }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Content Section - Takes 2 columns on desktop */}
                    <div className={`lg:col-span-2 p-6 sm:p-8 lg:p-10 flex flex-col justify-center ${isOdd ? 'lg:order-1' : ''} bg-white`}>
                      
                      {/* Description */}
                      <motion.p
                        animate={{
                          opacity: isActive ? 1 : 0.85
                        }}
                        className="text-sm sm:text-base lg:text-lg text-gray-600 mb-6 lg:mb-8 leading-relaxed"
                      >
                        {item.description}
                      </motion.p>

                      {/* Features List */}
                      <div className="space-y-3 mb-6 lg:mb-8">
                        {item.features.map((feature, fIndex) => (
                          <motion.div
                            key={fIndex}
                            initial={{ opacity: 0, x: -20 }}
                            animate={inView ? { opacity: 1, x: 0 } : {}}
                            transition={{ delay: index * 0.08 + fIndex * 0.05 + 0.5 }}
                            whileHover={{ x: 6 }}
                            className="flex items-center gap-3 group/feature"
                          >
                            <motion.div
                              animate={{
                                scale: isActive ? 1.4 : 1,
                                rotate: isActive ? 45 : 0
                              }}
                              className={`w-2 h-2 bg-gradient-to-br ${item.gradient} flex-shrink-0`}
                            />
                            <span className="text-xs sm:text-sm lg:text-base text-gray-700 group-hover/feature:text-gray-900 transition-colors font-medium">
                              {feature}
                            </span>
                          </motion.div>
                        ))}
                      </div>

                      {/* CTA Button */}
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className={`inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r ${item.gradient} text-white text-sm sm:text-base font-medium w-full sm:w-auto`}
                      >
                        <span>Learn More</span>
                        <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={2} />
                      </motion.button>
                    </div>
                  </div>

                  {/* Side Accent Bar */}
                  <motion.div
                    className={`absolute top-0 ${isOdd ? 'left-0' : 'right-0'} bottom-0 w-1 bg-gradient-to-b ${item.gradient}`}
                    animate={{
                      scaleY: isActive ? 1 : 0
                    }}
                    transition={{ duration: 0.6 }}
                    style={{ transformOrigin: 'top' }}
                  />
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ExpertiseDesign;

/*
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Smartphone, Globe, TrendingUp, Code, Database, Cloud, Zap, Boxes, Cpu, ArrowRight, ChevronRight } from 'lucide-react';

// DESIGN 2: Magazine-Style Horizontal Cards - Editorial Layout with Slide Animations
const ExpertiseDesign2 = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });
  const [activeIndex, setActiveIndex] = useState(null);

  const expertiseData = [
    {
      title: "Android App Development",
      description: "Custom mobile solutions built by expert teams for startups, enterprises, and consumer applications with zero-defect delivery standards.",
      icon: Smartphone,
      bgImage: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1200&q=80",
      number: "01",
      stats: { value: "500+", label: "Apps Deployed" }
    },
    {
      title: "Website Development",
      description: "Enterprise-grade web applications and custom digital experiences built with modern frameworks and architectural best practices.",
      icon: Globe,
      bgImage: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=1200&q=80",
      number: "02",
      stats: { value: "300+", label: "Sites Launched" }
    },
    {
      title: "Digital Marketing",
      description: "Data-driven marketing strategies that drive measurable business growth through targeted social media and content campaigns.",
      icon: TrendingUp,
      bgImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80",
      number: "03",
      stats: { value: "5x", label: "Avg ROI" }
    },
    {
      title: "Software Development",
      description: "Reliable, scalable solutions for any platform, browser, or device leveraging the latest technology advancements and standards.",
      icon: Code,
      bgImage: "https://media.istockphoto.com/id/2244276959/photo/ai-concepts-for-developers-who-are-integrating-ai-into-their-applications-to-enable-users-to.jpg?s=612x612&w=0&k=20&c=FJd8kGq9h4dhFKbLJ9iGV1-B_8oFhqeveqfpN5dbXbM=",
      number: "04",
      stats: { value: "99%", label: "Uptime SLA" }
    },
    {
      title: "ERP Solutions",
      description: "Comprehensive enterprise resource planning systems designed to streamline operations and enhance organizational productivity.",
      icon: Database,
      bgImage: "https://media.istockphoto.com/id/2203186560/vector/business-process-automation-management-technology-driven-strategy-illustration-with-gears.jpg?s=612x612&w=0&k=20&c=0jU6VLmOdFBxJQdZLNw3F27h7OZbUVrHYc4h6XOK6aQ=",
      number: "05",
      stats: { value: "40%", label: "Efficiency Gain" }
    },
    {
      title: "AWS Cloud Services",
      description: "Expert cloud infrastructure solutions providing scalable, secure, and cost-effective deployment environments for modern applications.",
      icon: Cloud,
      bgImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgXckeaz6Q9BWq6SiMLs4OgTh2sByzu42ftw&s",
      number: "06",
      stats: { value: "24/7", label: "Monitoring" }
    },
    {
      title: "DevOps Services",
      description: "Accelerate software delivery with CI/CD pipelines, infrastructure automation, and continuous integration practices.",
      icon: Zap,
      bgImage: "https://media.istockphoto.com/id/2194211228/vector/ci-cd-process-involves-code-testing-and-deployment-key-objects-code.jpg?s=612x612&w=0&k=20&c=0OX5NA_3fLK_7PwUgo4JBdxUpQMlGBjAoNgR11V6YFA=",
      number: "07",
      stats: { value: "10x", label: "Faster Deploy" }
    },
    {
      title: "Docker Solutions",
      description: "Modernize applications with containerization technology for improved portability and seamless scalability across environments.",
      icon: Boxes,
      bgImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYsTI5GdMLUlAAwOwle2E__S6dWPodre7Aag&s",
      number: "08",
      stats: { value: "80%", label: "Cost Reduction" }
    },
    {
      title: "IoT Solutions",
      description: "Connect physical and digital ecosystems with intelligent solutions that transform sensor data into actionable business insights.",
      icon: Cpu,
      bgImage: "https://media.istockphoto.com/id/1259139097/photo/autonomous-car-sensor-system-concept-for-safety-of-driverless-mode-car-control.jpg?s=612x612&w=0&k=20&c=i2t-EueVUH7VxWIzWsRB3Op71Wo_JWS0ITbh8KIFEuo=",
      number: "09",
      stats: { value: "1M+", label: "Devices Connected" }
    }
  ];

  return (
    <section id="expertise" className="py-20 md:py-32 bg-gray-50">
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
                Expertise
              </p>
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-light text-gray-900 leading-none">
                What We
                <span className="block font-semibold mt-2">Deliver</span>
              </h2>
            </div>
            <p className="text-base md:text-lg text-gray-600 max-w-md leading-relaxed">
              Nine specialized services engineered to accelerate your digital transformation journey.
            </p>
          </div>
        </motion.div>

        <div className="space-y-4 md:space-y-6">
          {expertiseData.map((item, index) => (
            <HorizontalCard 
              key={index} 
              {...item} 
              delay={index * 0.06} 
              inView={inView}
              isActive={activeIndex === index}
              onActivate={() => setActiveIndex(activeIndex === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const HorizontalCard = ({ title, description, icon: Icon, bgImage, number, stats, delay, inView, isActive, onActivate }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay, duration: 0.5 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onClick={onActivate}
      className="group relative bg-white border border-gray-200 overflow-hidden cursor-pointer"
      style={{
        boxShadow: isHovered || isActive
          ? '0 10px 40px rgba(0,0,0,0.1)' 
          : '0 1px 3px rgba(0,0,0,0.05)'
      }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[200px] md:min-h-[240px]">
        
        <div className="lg:col-span-7 p-6 md:p-10 flex flex-col justify-center">
          
          <div className="flex items-start gap-4 md:gap-6 mb-4">
            <motion.div
              className="text-5xl md:text-6xl font-light text-gray-200"
              animate={{
                color: isHovered || isActive ? '#111827' : '#e5e7eb',
              }}
              transition={{ duration: 0.3 }}
            >
              {number}
            </motion.div>
            
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-gray-900 flex items-center justify-center">
                  <Icon className="w-5 h-5 md:w-6 md:h-6 text-white" strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl md:text-3xl font-normal text-gray-900 leading-tight">
                  {title}
                </h3>
              </div>
              
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ 
                  height: isActive ? 'auto' : 0,
                  opacity: isActive ? 1 : 0
                }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <p className="text-base text-gray-600 leading-relaxed mt-3">
                  {description}
                </p>
              </motion.div>
            </div>
          </div>

          <div className="flex items-center justify-between mt-4">
            
            <div>
              <div className="text-3xl md:text-4xl font-light text-gray-900">{stats.value}</div>
              <div className="text-xs font-medium text-gray-500 uppercase tracking-wider">{stats.label}</div>
            </div>

            <motion.div
              className="flex items-center gap-2 text-sm font-medium text-gray-900"
              animate={{
                x: isHovered || isActive ? 8 : 0,
              }}
              transition={{ duration: 0.3 }}
            >
              <span className="hidden sm:inline">View Details</span>
              <ChevronRight className="w-5 h-5" strokeWidth={2} />
            </motion.div>
          </div>
        </div>

        <div className="lg:col-span-5 relative h-48 lg:h-auto overflow-hidden bg-gray-100">
          <motion.div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${bgImage})` }}
            animate={{
              scale: isHovered || isActive ? 1.1 : 1,
            }}
            transition={{ duration: 0.7 }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-transparent to-transparent lg:from-transparent" />
          
          <div className="absolute inset-0 bg-black/20 lg:bg-black/40" />
        </div>
      </div>

      <motion.div
        className="absolute left-0 top-0 bottom-0 w-1 bg-gray-900"
        animate={{
          scaleY: isHovered || isActive ? 1 : 0,
        }}
        transition={{ duration: 0.4 }}
        style={{ originY: 0 }}
      />
    </motion.div>
  );
};

export default ExpertiseDesign2;
*/

/*
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Smartphone, Globe, TrendingUp, Code, Database, Cloud, Zap, Boxes, Cpu, ArrowRight, Plus } from 'lucide-react';

// DESIGN 3: Masonry Overlay Grid - Pinterest-style with Content Reveal
const ExpertiseDesign3 = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  const expertiseData = [
    {
      title: "Android App",
      subtitle: "Development",
      description: "Custom mobile solutions with expert teams for startups and enterprises.",
      icon: Smartphone,
      bgImage: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1200&q=80",
      features: ["Expert Teams", "Zero Defects", "Scalable Apps"],
      size: "normal" // normal, wide, tall
    },
    {
      title: "Website",
      subtitle: "Development",
      description: "Enterprise web applications built with modern frameworks and architecture.",
      icon: Globe,
      bgImage: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=1200&q=80",
      features: ["Modern Stack", "Responsive", "Fast Performance"],
      size: "wide"
    },
    {
      title: "Digital",
      subtitle: "Marketing",
      description: "Data-driven strategies driving measurable business growth and engagement.",
      icon: TrendingUp,
      bgImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80",
      features: ["ROI Focused", "Multi-Channel", "Analytics"],
      size: "normal"
    },
    {
      title: "Software",
      subtitle: "Development",
      description: "Scalable solutions for any platform leveraging latest technology standards.",
      icon: Code,
      bgImage: "https://media.istockphoto.com/id/2244276959/photo/ai-concepts-for-developers-who-are-integrating-ai-into-their-applications-to-enable-users-to.jpg?s=612x612&w=0&k=20&c=FJd8kGq9h4dhFKbLJ9iGV1-B_8oFhqeveqfpN5dbXbM=",
      features: ["Cross-Platform", "Reliable", "Secure"],
      size: "tall"
    },
    {
      title: "ERP",
      subtitle: "Solutions",
      description: "Comprehensive systems designed to streamline enterprise operations.",
      icon: Database,
      bgImage: "https://media.istockphoto.com/id/2203186560/vector/business-process-automation-management-technology-driven-strategy-illustration-with-gears.jpg?s=612x612&w=0&k=20&c=0jU6VLmOdFBxJQdZLNw3F27h7OZbUVrHYc4h6XOK6aQ=",
      features: ["Integrated", "Automated", "Insights"],
      size: "normal"
    },
    {
      title: "AWS Cloud",
      subtitle: "Services",
      description: "Scalable, secure cloud infrastructure for modern application deployment.",
      icon: Cloud,
      bgImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgXckeaz6Q9BWq6SiMLs4OgTh2sByzu42ftw&s",
      features: ["Scalable", "Secure", "Cost-Effective"],
      size: "normal"
    },
    {
      title: "DevOps",
      subtitle: "Services",
      description: "CI/CD pipelines and infrastructure automation for faster delivery.",
      icon: Zap,
      bgImage: "https://media.istockphoto.com/id/2194211228/vector/ci-cd-process-involves-code-testing-and-deployment-key-objects-code.jpg?s=612x612&w=0&k=20&c=0OX5NA_3fLK_7PwUgo4JBdxUpQMlGBjAoNgR11V6YFA=",
      features: ["CI/CD", "Automated", "Fast Deploy"],
      size: "wide"
    },
    {
      title: "Docker",
      subtitle: "Solutions",
      description: "Containerization technology for improved portability and scalability.",
      icon: Boxes,
      bgImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYsTI5GdMLUlAAwOwle2E__S6dWPodre7Aag&s",
      features: ["Containers", "Portable", "Efficient"],
      size: "normal"
    },
    {
      title: "IoT",
      subtitle: "Solutions",
      description: "Smart solutions transforming sensor data into actionable insights.",
      icon: Cpu,
      bgImage: "https://media.istockphoto.com/id/1259139097/photo/autonomous-car-sensor-system-concept-for-safety-of-driverless-mode-car-control.jpg?s=612x612&w=0&k=20&c=i2t-EueVUH7VxWIzWsRB3Op71Wo_JWS0ITbh8KIFEuo=",
      features: ["Connected", "Smart", "Real-Time"],
      size: "normal"
    }
  ];

  return (
    <section id="expertise" className="py-20 md:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 md:mb-20 max-w-4xl"
        >
          <motion.div className="inline-flex items-center gap-3 mb-6">
            <div className="w-12 h-px bg-gray-900" />
            <span className="text-xs font-semibold text-gray-900 uppercase tracking-wider">
              Expertise
            </span>
          </motion.div>
          
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-light text-gray-900 mb-6 leading-tight">
            Specialized
            <span className="block font-medium mt-1">Capabilities</span>
          </h2>
          
          <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
            A comprehensive suite of technology solutions crafted to elevate your business operations and drive sustainable growth.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 auto-rows-auto">
          {expertiseData.map((item, index) => (
            <MasonryCard 
              key={index} 
              {...item} 
              delay={index * 0.08} 
              inView={inView}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const MasonryCard = ({ title, subtitle, description, icon: Icon, bgImage, features, size, delay, inView }) => {
  const [isHovered, setIsHovered] = useState(false);

  // Size classes
  const sizeClasses = {
    normal: 'sm:col-span-1 h-80 md:h-96',
    wide: 'sm:col-span-2 h-80 md:h-96',
    tall: 'sm:col-span-1 h-96 md:h-[480px]'
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ delay, duration: 0.5 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className={`group relative overflow-hidden bg-white border border-gray-200 cursor-pointer ${sizeClasses[size] || sizeClasses.normal}`}
      style={{
        boxShadow: isHovered 
          ? '0 20px 60px rgba(0,0,0,0.15)' 
          : '0 1px 3px rgba(0,0,0,0.05)'
      }}
    >
      
      <motion.div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${bgImage})` }}
        animate={{
          scale: isHovered ? 1.1 : 1,
        }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />

      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/50 to-black/70" />
      
      <motion.div
        className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent"
        animate={{
          opacity: isHovered ? 0.95 : 0.7,
        }}
        transition={{ duration: 0.4 }}
      />

     
      <div className="relative h-full p-6 md:p-8 flex flex-col">
        
        <motion.div
          animate={{
            y: isHovered ? -6 : 0,
          }}
          transition={{ duration: 0.3 }}
          className="mb-auto"
        >
          <div className="w-14 h-14 bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center">
            <Icon className="w-7 h-7 text-white" strokeWidth={1.5} />
          </div>
        </motion.div>

        <div className="mb-4">
          <motion.h3 
            className="text-3xl md:text-4xl font-light text-white leading-none mb-1"
            animate={{
              y: isHovered ? -4 : 0,
            }}
            transition={{ duration: 0.3 }}
          >
            {title}
          </motion.h3>
          <motion.div
            className="text-3xl md:text-4xl font-medium text-white leading-none"
            animate={{
              y: isHovered ? -4 : 0,
            }}
            transition={{ duration: 0.3, delay: 0.05 }}
          >
            {subtitle}
          </motion.div>

          <motion.p
            className="text-sm md:text-base text-white/90 mt-4 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{
              opacity: isHovered ? 1 : 0,
              y: isHovered ? 0 : 20,
            }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            {description}
          </motion.p>
        </div>
        <div className="space-y-4">
          
          <motion.div
            className="flex flex-wrap gap-2"
            initial={{ opacity: 0, y: 10 }}
            animate={{
              opacity: isHovered ? 1 : 0,
              y: isHovered ? 0 : 10,
            }}
            transition={{ duration: 0.3, delay: 0.15 }}
          >
            {features.map((feature, i) => (
              <div
                key={i}
                className="px-3 py-1 bg-white/10 backdrop-blur-sm border border-white/20"
              >
                <span className="text-xs font-medium text-white">{feature}</span>
              </div>
            ))}
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{
              opacity: isHovered ? 1 : 0,
              y: isHovered ? 0 : 10,
            }}
            transition={{ duration: 0.3, delay: 0.2 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white text-gray-900 group/btn">
              <span className="text-sm font-medium">Learn More</span>
              <motion.div
                animate={{
                  x: isHovered ? 4 : 0,
                }}
                transition={{ duration: 0.3 }}
              >
                <ArrowRight className="w-4 h-4" strokeWidth={2} />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
      <motion.div
        className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-white/30"
        animate={{
          opacity: isHovered ? 1 : 0,
          scale: isHovered ? 1 : 0.8,
        }}
        transition={{ duration: 0.3 }}
        style={{ originX: 1, originY: 0 }}
      />
      <motion.div
        className="absolute top-6 right-6"
        animate={{
          rotate: isHovered ? 90 : 0,
          scale: isHovered ? 1 : 0.9,
        }}
        transition={{ duration: 0.4 }}
      >
        <Plus className="w-6 h-6 text-white/50" strokeWidth={1.5} />
      </motion.div>
    </motion.div>
  );
};

export default ExpertiseDesign3;
*/