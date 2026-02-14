
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  Users, Award, Clock, Target, Lightbulb, TrendingUp
} from 'lucide-react';

export const WhyChooseDesign1 = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const reasons = [
    { 
      icon: Users, 
      title: "Expert Team", 
      description: "Certified professionals with 10+ years average experience. Our specialists bring deep domain expertise across technology, business, and innovation.",
      metric: "150+",
      metricLabel: "Certified Experts"
    },
    { 
      icon: Award, 
      title: "Proven Excellence", 
      description: "Track record of delivering complex enterprise solutions. 98% client retention rate with Fortune 500 companies and industry leaders.",
      metric: "500+",
      metricLabel: "Successful Projects"
    },
    { 
      icon: Lightbulb, 
      title: "Strategic Innovation", 
      description: "Cutting-edge solutions leveraging AI, cloud architecture, and emerging technologies. Future-proof implementations that scale.",
      metric: "24/7",
      metricLabel: "R&D Innovation"
    },
    { 
      icon: TrendingUp, 
      title: "Business Value", 
      description: "ROI-focused approach with measurable outcomes. Average 3x return on technology investments within first year of deployment.",
      metric: "3x",
      metricLabel: "Average ROI"
    },
    { 
      icon: Clock, 
      title: "Agile Delivery", 
      description: "Predictable timelines with adaptive methodology. Weekly iterations, continuous deployment, and transparent progress tracking.",
      metric: "99%",
      metricLabel: "On-Time Delivery"
    },
    { 
      icon: Target, 
      title: "Enterprise Scale", 
      description: "Architecture designed for growth. From startup MVP to enterprise systems handling millions of transactions per day.",
      metric: "10M+",
      metricLabel: "Daily Transactions"
    }
  ];

  const selected = reasons[selectedIndex];

  return (
    <section className="py-5 md:py-8 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 md:mb-24"
        >
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <motion.p 
                className="text-sm font-semibold tracking-wider text-gray-500 uppercase mb-4"
                style={{ letterSpacing: '0.15em' }}
              >
                Why Partner With Us
              </motion.p>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-gray-900 leading-tight">
                Built on
                <span className="block font-semibold mt-1">Excellence & Innovation</span>
              </h2>
            </div>
            <p className="text-base md:text-lg text-gray-600 max-w-md leading-relaxed">
              Six core competencies that drive exceptional results for enterprise clients worldwide.
            </p>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">
          
          <div className="space-y-3">
            {reasons.map((reason, i) => {
              const isSelected = selectedIndex === i;
              
              return (
                <motion.button
                  key={i}
                  onClick={() => setSelectedIndex(i)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: i * 0.05, duration: 0.4 }}
                  className={`
                    w-full text-left p-6 md:p-8 transition-all duration-300 relative
                    ${isSelected ? 'bg-white' : 'bg-transparent hover:bg-white/50'}
                  `}
                  style={{
                    border: `1px solid ${isSelected ? '#e5e7eb' : 'transparent'}`,
                    boxShadow: isSelected ? '0 1px 3px rgba(0,0,0,0.05)' : 'none'
                  }}
                >
                  <motion.div
                    className="absolute left-0 top-0 bottom-0 w-0.5 bg-gray-900"
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: isSelected ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                    style={{ originY: 0 }}
                  />

                  <div className="flex items-start gap-4 md:gap-6">
                    
                    <div className={`
                      text-xl md:text-2xl font-light transition-colors duration-300
                      ${isSelected ? 'text-gray-900' : 'text-gray-400'}
                    `}>
                      {String(i + 1).padStart(2, '0')}
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className={`
                        text-xl md:text-2xl font-normal mb-2 transition-colors duration-300
                        ${isSelected ? 'text-gray-900' : 'text-gray-700'}
                      `}>
                        {reason.title}
                      </h3>
                      
                      <motion.p
                        className={`
                          text-sm md:text-base text-gray-600 leading-relaxed lg:hidden
                          ${isSelected ? 'block' : 'hidden'}
                        `}
                      >
                        {reason.description}
                      </motion.p>
                    </div>

                    <div className={`
                      transition-all duration-300 flex-shrink-0
                      ${isSelected ? 'opacity-100 scale-100' : 'opacity-40 scale-90'}
                    `}>
                      <reason.icon className="w-6 h-6 md:w-7 md:h-7 text-gray-900" strokeWidth={1.5} />
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>

          <div className="hidden lg:block">
            <motion.div
              key={selectedIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="sticky top-24"
            >
              <div className="bg-white border border-gray-200 p-12">
               
                <div className="w-16 h-16 bg-gray-900 flex items-center justify-center mb-8">
                  <selected.icon className="w-8 h-8 text-white" strokeWidth={1.5} />
                </div>

                <h3 className="text-3xl font-normal text-gray-900 mb-6">
                  {selected.title}
                </h3>

                <p className="text-lg text-gray-600 leading-relaxed mb-12">
                  {selected.description}
                </p>

                <div className="border-t border-gray-200 pt-8">
                  <div className="text-5xl font-light text-gray-900 mb-2">
                    {selected.metric}
                  </div>
                  <div className="text-sm font-medium tracking-wider text-gray-500 uppercase">
                    {selected.metricLabel}
                  </div>
                </div>
              </div>

              <div className="mt-8 h-1 bg-gray-900 w-24" />
            </motion.div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 mt-12 lg:hidden">
          {reasons.map((reason, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.05 }}
              className="text-center"
            >
              <div className="text-3xl sm:text-4xl font-light text-gray-900 mb-1">
                {reason.metric}
              </div>
              <div className="text-xs font-medium tracking-wider text-gray-500 uppercase">
                {reason.metricLabel}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseDesign1;


/*
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  Users, Award, Clock, Target, Lightbulb, TrendingUp, ArrowUpRight
} from 'lucide-react';

// DESIGN 2: Grid System with Hover Reveals - Corporate, Data-Driven, Professional
export const WhyChooseDesign2 = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const reasons = [
    { 
      icon: Users, 
      title: "Expert Team", 
      description: "Our professionals average 12+ years of experience in enterprise technology. Deep expertise across cloud architecture, AI/ML, and digital transformation.",
      stats: [
        { label: "Average Experience", value: "12+ Years" },
        { label: "Certifications", value: "500+" },
        { label: "Team Size", value: "150+" }
      ]
    },
    { 
      icon: Award, 
      title: "Proven Excellence", 
      description: "Consistent delivery of complex projects for Fortune 500 companies. Industry-leading client satisfaction and retention metrics.",
      stats: [
        { label: "Client Retention", value: "98%" },
        { label: "Projects Delivered", value: "500+" },
        { label: "Success Rate", value: "99.2%" }
      ]
    },
    { 
      icon: Lightbulb, 
      title: "Strategic Innovation", 
      description: "Continuous investment in R&D and emerging technologies. Early adoption of AI, blockchain, and cloud-native architectures.",
      stats: [
        { label: "R&D Investment", value: "15%" },
        { label: "Patents Filed", value: "24" },
        { label: "Innovation Labs", value: "3" }
      ]
    },
    { 
      icon: TrendingUp, 
      title: "Business Impact", 
      description: "Measurable ROI and business outcomes. Average 3x return on technology investment within 12 months of deployment.",
      stats: [
        { label: "Average ROI", value: "3.2x" },
        { label: "Cost Reduction", value: "40%" },
        { label: "Revenue Growth", value: "+127%" }
      ]
    },
    { 
      icon: Clock, 
      title: "Agile Excellence", 
      description: "Predictable delivery with adaptive methodology. Transparent progress tracking, weekly iterations, and continuous deployment.",
      stats: [
        { label: "On-Time Delivery", value: "99%" },
        { label: "Sprint Velocity", value: "High" },
        { label: "Code Coverage", value: "95%" }
      ]
    },
    { 
      icon: Target, 
      title: "Enterprise Scale", 
      description: "Architecture built for massive scale and reliability. Systems handling millions of daily transactions with 99.99% uptime.",
      stats: [
        { label: "Daily Transactions", value: "10M+" },
        { label: "Uptime SLA", value: "99.99%" },
        { label: "Response Time", value: "<50ms" }
      ]
    }
  ];

  return (
    <section className="py-16 md:py-24 lg:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-16 md:mb-20"
        >
          <p className="text-sm font-semibold tracking-widest text-gray-500 uppercase mb-4">
            Our Competitive Advantage
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-gray-900 mb-6 leading-tight">
            Why Industry Leaders
            <span className="block font-medium">Choose Strydo</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
            Data-backed excellence across six core dimensions of technology partnership.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-gray-300">
          {reasons.map((reason, i) => (
            <GridCard key={i} {...reason} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
};

const GridCard = ({ icon: Icon, title, description, stats, index, inView }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={() => setIsHovered(true)}
      className="bg-gray-50 relative group cursor-pointer"
    >
      <motion.div
        className="absolute inset-0 bg-white"
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      />

      <div className="relative p-8 md:p-10 lg:p-12 h-full flex flex-col">
        
        <div className="mb-8">
       
          <div className="flex items-start justify-between mb-6">
            <motion.div
              animate={{
                scale: isHovered ? 1.1 : 1,
                rotate: isHovered ? 5 : 0
              }}
              transition={{ duration: 0.3 }}
            >
              <Icon className="w-8 h-8 md:w-9 md:h-9 text-gray-900" strokeWidth={1.5} />
            </motion.div>
            
            <div className="text-right">
              <motion.div 
                className="text-6xl md:text-7xl font-extralight text-gray-200"
                animate={{
                  color: isHovered ? '#111827' : '#e5e7eb'
                }}
                transition={{ duration: 0.3 }}
              >
                {String(index + 1).padStart(2, '0')}
              </motion.div>
            </div>
          </div>

          <h3 className="text-2xl md:text-3xl font-normal text-gray-900 mb-4 leading-tight">
            {title}
          </h3>
          <motion.p 
            className="text-sm md:text-base text-gray-600 leading-relaxed"
            animate={{
              opacity: isHovered ? 1 : 0.8
            }}
          >
            {description}
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{
            opacity: isHovered ? 1 : 0,
            y: isHovered ? 0 : 10
          }}
          transition={{ duration: 0.3 }}
          className="mt-auto pt-8 border-t border-gray-200"
        >
          <div className="space-y-3">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{
                  opacity: isHovered ? 1 : 0,
                  x: isHovered ? 0 : -10
                }}
                transition={{ delay: 0.1 + i * 0.05, duration: 0.3 }}
                className="flex justify-between items-baseline"
              >
                <span className="text-xs font-medium tracking-wider text-gray-500 uppercase">
                  {stat.label}
                </span>
                <span className="text-lg font-light text-gray-900">
                  {stat.value}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="absolute bottom-8 right-8 md:bottom-10 md:right-10"
          initial={{ opacity: 0, x: -10, y: 10 }}
          animate={{
            opacity: isHovered ? 1 : 0,
            x: isHovered ? 0 : -10,
            y: isHovered ? 0 : 10
          }}
          transition={{ duration: 0.3 }}
        >
          <ArrowUpRight className="w-5 h-5 md:w-6 md:h-6 text-gray-900" strokeWidth={1.5} />
        </motion.div>
      </div>
    </motion.div>
  );
};

export default WhyChooseDesign2;


*/
/*
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  Users, Award, Clock, Target, Lightbulb, TrendingUp
} from 'lucide-react';

export const WhyChooseDesign3 = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  const reasons = [
    { 
      icon: Users, 
      title: "Expert Team", 
      shortDesc: "12+ years average experience",
      description: "Certified professionals with deep domain expertise across enterprise technology, cloud architecture, and digital transformation. Our team brings strategic thinking and technical excellence to every engagement.",
      highlight: "150+ Specialists"
    },
    { 
      icon: Award, 
      title: "Proven Excellence", 
      shortDesc: "98% client retention rate",
      description: "Consistent delivery of complex enterprise projects for Fortune 500 companies. Track record of exceeding expectations with measurable business outcomes and long-term partnerships.",
      highlight: "500+ Projects"
    },
    { 
      icon: Lightbulb, 
      title: "Strategic Innovation", 
      shortDesc: "15% annual R&D investment",
      description: "Continuous exploration of emerging technologies. Early adoption of AI, machine learning, and cloud-native architectures. Three dedicated innovation labs driving next-generation solutions.",
      highlight: "24 Patents"
    },
    { 
      icon: TrendingUp, 
      title: "Business Impact", 
      shortDesc: "3.2x average ROI",
      description: "Technology investments that deliver measurable business value. Average 40% cost reduction and 127% revenue growth within first year. Data-driven approach to digital transformation.",
      highlight: "40% Cost Savings"
    },
    { 
      icon: Clock, 
      title: "Agile Excellence", 
      shortDesc: "99% on-time delivery",
      description: "Predictable execution with adaptive methodology. Weekly iterations, continuous deployment, and transparent progress tracking. Agile practices refined over hundreds of successful projects.",
      highlight: "95% Code Coverage"
    },
    { 
      icon: Target, 
      title: "Enterprise Scale", 
      shortDesc: "99.99% uptime SLA",
      description: "Architecture designed for massive scale and reliability. Systems handling 10M+ daily transactions with sub-50ms response times. Infrastructure that grows with your business.",
      highlight: "10M+ Transactions"
    }
  ];

  return (
    <section className="bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-20 md:mb-32"
        >
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-16">
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                <p className="text-xs md:text-sm font-semibold tracking-widest text-gray-500 uppercase mb-6">
                  Why Partner With Strydo
                </p>
                <h2 className="text-5xl md:text-6xl lg:text-7xl font-light text-gray-900 leading-[1.1] mb-6">
                  Enterprise
                  <span className="block font-normal">Technology</span>
                  <span className="block font-normal">Excellence</span>
                </h2>
              </motion.div>
            </div>
            <div className="lg:col-span-5 flex items-end">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="text-base md:text-lg text-gray-600 leading-relaxed max-w-md"
              >
                Six core competencies that define our approach to digital transformation and technology partnership.
              </motion.p>
            </div>
          </div>
        </motion.div>
        <div className="space-y-12 md:space-y-20 lg:space-y-24">
          {reasons.map((reason, i) => (
            <ReasonBlock 
              key={i} 
              {...reason} 
              index={i} 
              isEven={i % 2 === 0}
              inView={inView}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const ReasonBlock = ({ icon: Icon, title, shortDesc, description, highlight, index, isEven, inView }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [blockRef, blockInView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <motion.div
      ref={blockRef}
      initial={{ opacity: 0, y: 40 }}
      animate={blockInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.1, duration: 0.7 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={() => setIsHovered(true)}
      className={`grid lg:grid-cols-12 gap-8 lg:gap-12 items-start ${!isEven ? 'lg:flex-row-reverse' : ''}`}
    >
      <div className={`lg:col-span-3 ${!isEven ? 'lg:col-start-10' : ''}`}>
        <div className="flex lg:flex-col items-start gap-6 lg:gap-8">
          
          <motion.div 
            className="text-7xl md:text-8xl lg:text-9xl font-extralight leading-none text-gray-200"
            animate={{
              color: isHovered ? '#111827' : '#e5e7eb'
            }}
            transition={{ duration: 0.4 }}
          >
            {String(index + 1).padStart(2, '0')}
          </motion.div>

          <motion.div
            className="w-14 h-14 md:w-16 md:h-16 bg-white border border-gray-200 flex items-center justify-center"
            animate={{
              borderColor: isHovered ? '#111827' : '#e5e7eb',
              scale: isHovered ? 1.05 : 1
            }}
            transition={{ duration: 0.3 }}
          >
            <Icon className="w-7 h-7 md:w-8 md:h-8 text-gray-900" strokeWidth={1.5} />
          </motion.div>
        </div>
      </div>

      <div className={`lg:col-span-9 ${!isEven ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
        <div className="max-w-2xl">
          <motion.h3 
            className="text-3xl md:text-4xl lg:text-5xl font-light text-gray-900 mb-4 leading-tight"
            animate={{
              x: isHovered ? 8 : 0
            }}
            transition={{ duration: 0.3 }}
          >
            {title}
          </motion.h3>

          <p className="text-lg md:text-xl font-normal text-gray-900 mb-6">
            {shortDesc}
          </p>

          <motion.div 
            className="h-px bg-gray-300 mb-8"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: blockInView ? 1 : 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            style={{ originX: 0 }}
          />

          <p className="text-base md:text-lg text-gray-600 leading-relaxed mb-8">
            {description}
          </p>

          <motion.div
            className="inline-flex items-baseline gap-3 bg-white border border-gray-200 px-6 py-4"
            animate={{
              borderColor: isHovered ? '#111827' : '#e5e7eb',
              x: isHovered ? 8 : 0
            }}
            transition={{ duration: 0.3 }}
          >
            <span className="text-2xl md:text-3xl font-light text-gray-900">
              {highlight}
            </span>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default WhyChooseDesign3;
*/