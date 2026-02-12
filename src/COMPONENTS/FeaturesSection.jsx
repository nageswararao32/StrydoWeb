import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  Users, Award, Star, ArrowRight, Linkedin, Twitter, Facebook, 
  Instagram, Mail, Phone, MapPin, ChevronLeft, ChevronRight
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';


export const InnovationsSection = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const projects = [
    { title: "E-Commerce Platform", category: "Web Development", image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=900&q=80" },
    { title: "Healthcare System", category: "ERP Solutions", image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900&q=80" },
    { title: "Fitness App", category: "Mobile Development", image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=900&q=80" },
    { title: "Smart Home", category: "IoT Solutions", image: "https://images.unsplash.com/photo-1558002038-1055907df827?w=900&q=80" },
    { title: "Cloud Migration", category: "AWS Services", image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=900&q=80" },
    { title: "Marketing Campaign", category: "Digital Marketing", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&q=80" }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div ref={ref} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="text-center mb-12">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">Our Innovations</h2>
          <p className="text-lg text-gray-600">Latest projects showcasing our expertise</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className="group relative h-80 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow"
            >
              <div className="absolute inset-0">
                <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 to-gray-900/20" />
              </div>

              <div className="relative h-full p-8 flex flex-col justify-between">
                <div className="inline-block px-4 py-1.5 bg-white/90 rounded-full text-xs font-semibold text-blue-600 self-start">
                  {project.category}
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-white mb-4">{project.title}</h3>
                  <div className="flex items-center text-white font-medium">
                    View Project <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Trusted Clients
export const TrustedClientsSection = () => {
  const clientsByCategory = {
    'Technology Giants': [
      { name: 'Google', logo: 'https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_272x92dp.png' },
      { name: 'Microsoft', logo: 'https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg' },
      { name: 'Amazon', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg' },
      { name: 'IBM', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg' }
    ],
    'IT Services': [
      { name: 'TCS', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/95/TCS_Logo.png' },
      { name: 'Infosys', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/95/Infosys_logo.svg' },
      { name: 'Wipro', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a0/Wipro_Primary_Logo_Color_RGB.svg' },
      { name: 'HCL', logo: 'https://upload.wikimedia.org/wikipedia/commons/c/c4/HCLTech_logo.svg' }
    ],
    'Consulting Firms': [
      { name: 'Accenture', logo: 'https://upload.wikimedia.org/wikipedia/commons/c/cd/Accenture.svg' },
      { name: 'Cognizant', logo: 'https://upload.wikimedia.org/wikipedia/commons/6/6a/Cognizant_logo_2022.svg' },
      { name: 'Tech Mahindra', logo: 'https://upload.wikimedia.org/wikipedia/commons/3/3a/Tech_Mahindra_New_Logo.svg' },
      { name: 'Oracle', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/50/Oracle_logo.svg' }
    ]
  };

  return (
    <section className="py-4 bg-white overflow-hidden">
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
            <span className="text-xs font-semibold text-gray-900 uppercase">Client Portfolio</span>
          </motion.div>
          
          <h2 className="text-5xl md:text-6xl font-light text-gray-900 mb-6 leading-none">
            Industry Leaders Trust Us
          </h2>
        </motion.div>

        {/* Categories */}
        <div className="space-y-12">
          {Object.entries(clientsByCategory).map(([category, clients], categoryIndex) => (
            <div key={category}>
              {/* Category Title */}
              <motion.h3 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-6"
              >
                {category}
              </motion.h3>

              {/* Scrolling Row */}
              <div className="relative overflow-hidden">
                <motion.div
                  animate={{ x: categoryIndex % 2 === 0 ? [0, -1920] : [-1920, 0] }}
                  transition={{ 
                    x: { 
                      repeat: Infinity, 
                      repeatType: "loop", 
                      duration: 30, 
                      ease: "linear" 
                    } 
                  }}
                  className="flex gap-6"
                >
                  {[...clients, ...clients, ...clients, ...clients].map((client, i) => (
                    <motion.div
                      key={i}
                      whileHover={{ scale: 1.05 }}
                      className="flex-shrink-0 w-48 h-28 bg-gray-50 border border-gray-200 flex items-center justify-center p-6 group hover:bg-white hover:shadow-md transition-all duration-300"
                    >
                      <img 
                        src={client.logo} 
                        alt={client.name} 
                        className="max-w-full max-h-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300"
                        onError={(e) => { 
                          e.target.style.display = 'none'; 
                          e.target.parentElement.innerHTML = `<div class="text-base font-semibold text-gray-700">${client.name}</div>`; 
                        }} 
                      />
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Tools
export const ToolsSection = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const toolsByCategory = {
    'All': [
      { name: 'React', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg', category: 'Frontend' },
      { name: 'Node.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg', category: 'Backend' },
      { name: 'AWS', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg', category: 'Cloud' },
      { name: 'Docker', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg', category: 'DevOps' },
      { name: 'MongoDB', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg', category: 'Database' },
      { name: 'Flutter', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg', category: 'Mobile' },
      { name: 'Python', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg', category: 'Backend' },
      { name: 'TypeScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg', category: 'Frontend' },
      { name: 'PostgreSQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg', category: 'Database' },
      { name: 'Kubernetes', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg', category: 'DevOps' },
      { name: 'Java', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg', category: 'Backend' },
      { name: 'Redis', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg', category: 'Database' },
      { name: 'Arduino', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/arduino/arduino-original.svg', category: 'IoT' },
      { name: 'SAP', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/59/SAP_2011_logo.svg', category: 'ERP' },
      { name: 'Google Analytics', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg', category: 'Marketing' },
      { name: 'Raspberry Pi', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/raspberrypi/raspberrypi-original.svg', category: 'IoT' }
    ],
    'Frontend': [
      { name: 'React', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
      { name: 'TypeScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
      { name: 'Next.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg' },
      { name: 'Tailwind', logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTU-mspyndicMBTk-KdKp96OZiaD2rkYLYzFQ&s' }
    ],
    'Backend': [
      { name: 'Node.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
      { name: 'Python', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
      { name: 'Java', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
      { name: 'Go', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg' }
    ],
    'Cloud': [
      { name: 'AWS', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg' },
      { name: 'Azure', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg' },
      { name: 'GCP', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg' }
    ],
    'DevOps': [
      { name: 'Docker', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
      { name: 'Kubernetes', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg' },
      { name: 'Jenkins', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jenkins/jenkins-original.svg' },
      { name: 'GitLab', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/gitlab/gitlab-original.svg' }
    ],
    'Mobile': [
      { name: 'Flutter', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg' },
      { name: 'React Native', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
      { name: 'Kotlin', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg' },
      { name: 'Swift', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swift/swift-original.svg' }
    ],
    'IoT': [
      { name: 'Arduino', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/arduino/arduino-original.svg' },
      { name: 'Raspberry Pi', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/raspberrypi/raspberrypi-original.svg' },
      { name: 'MQTT', logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRaBxjQstTAo8nMQxrvRda4OzkdMONbiypAoQ&s' }
    ],
    'ERP': [
      { name: 'SAP', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/59/SAP_2011_logo.svg' },
      { name: 'Salesforce', logo: 'https://upload.wikimedia.org/wikipedia/commons/f/f9/Salesforce.com_logo.svg' },
      { name: 'Odoo', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a7/Odoo_Official_Logo.png' }
    ]
  };

  const categories = Object.keys(toolsByCategory);
  const displayTools = toolsByCategory[activeCategory];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <motion.div 
            className="inline-block mb-4 px-4 py-1.5 bg-gray-50 border border-gray-200"
            style={{ letterSpacing: '0.1em' }}
          >
            <span className="text-xs font-semibold text-gray-900 uppercase">Tech Arsenal</span>
          </motion.div>
          
          <h2 className="text-5xl md:text-6xl font-light text-gray-900 mb-6 leading-none">
            Our Technology Stack
          </h2>
          
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed font-normal mb-8">
            From frontend to IoT, we leverage the best tools for every solution.
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setActiveCategory(category)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-2 text-sm font-medium border transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-gray-900 text-white border-gray-900'
                    : 'bg-white text-gray-700 border-gray-200 hover:border-gray-900'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Tools Display */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6"
          >
            {displayTools.map((tool, index) => (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -8, scale: 1.05 }}
                className="bg-gray-50 border border-gray-200 p-6 flex flex-col items-center justify-center gap-4 hover:bg-white hover:shadow-lg transition-all duration-300 group"
              >
                <div className="w-16 h-16 flex items-center justify-center">
                  <img 
                    src={tool.logo} 
                    alt={tool.name} 
                    className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-300"
                    onError={(e) => e.target.style.display = 'none'} 
                  />
                </div>
                <span className="text-xs font-medium text-gray-900 text-center">{tool.name}</span>
                {tool.category && (
                  <span className="text-xs text-gray-500 font-normal">{tool.category}</span>
                )}
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const testimonials = [
    { 
      name: "John Smith", 
      position: "CEO", 
      company: "TechCorp",
      avatar: "https://i.pravatar.cc/150?img=12", 
      rating: 5, 
      image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&q=80",
      text: "Outstanding service! They transformed our outdated system into a modern, efficient platform. The team's expertise in ERP solutions helped us streamline operations and reduce costs by 35%. Highly recommended for enterprise solutions." 
    },
    { 
      name: "Sarah Johnson", 
      position: "Marketing Director", 
      company: "GlobalBiz",
      avatar: "https://i.pravatar.cc/150?img=45", 
      rating: 5, 
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
      text: "The digital marketing campaign exceeded all expectations. Our engagement increased by 300% within three months! Their data-driven approach and creative strategies delivered measurable ROI. A true game-changer for our brand." 
    },
    { 
      name: "Michael Chen", 
      position: "CTO", 
      company: "InnovateLabs",
      avatar: "https://i.pravatar.cc/150?img=33", 
      rating: 5, 
      image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&q=80",
      text: "Professional, responsive, and incredibly skilled. Delivered our mobile app ahead of schedule with zero bugs. The clean code architecture and scalable design exceeded our technical requirements. Best development team we've worked with." 
    },
    { 
      name: "Emily Rodriguez", 
      position: "Product Manager", 
      company: "StartupX",
      avatar: "https://i.pravatar.cc/150?img=47", 
      rating: 5, 
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80",
      text: "Game-changer for our business. Their web development expertise helped us scale rapidly and efficiently. The platform handles 10x our original traffic without any performance issues. Exceptional quality and support." 
    },
    { 
      name: "David Kumar", 
      position: "Founder", 
      company: "CloudSolutions",
      avatar: "https://i.pravatar.cc/150?img=15", 
      rating: 5, 
      image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&q=80",
      text: "Seamless cloud migration to AWS with zero downtime. Their DevOps team automated our entire deployment pipeline, reducing release cycles from weeks to hours. Great expertise in cloud architecture and security." 
    },
    { 
      name: "Lisa Thompson", 
      position: "Operations Head", 
      company: "RetailPro",
      avatar: "https://i.pravatar.cc/150?img=26", 
      rating: 5, 
      image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80",
      text: "40% productivity increase with their custom ERP implementation! The system integrates perfectly with our existing workflows. Real-time inventory tracking and automated reporting saved us countless hours. Worth every penny." 
    },
    { 
      name: "James Wilson", 
      position: "Tech Lead", 
      company: "DevHub",
      avatar: "https://i.pravatar.cc/150?img=8", 
      rating: 5, 
      image: "https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?w=800&q=80",
      text: "10x faster deployments with their DevOps transformation! CI/CD pipelines, Docker containerization, and infrastructure automation revolutionized our development process. The team's technical depth is truly impressive." 
    },
    { 
      name: "Maria Garcia", 
      position: "Director", 
      company: "HealthTech Inc",
      avatar: "https://i.pravatar.cc/150?img=32", 
      rating: 5, 
      image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&q=80",
      text: "Robust healthcare management system that revolutionized our patient care. HIPAA-compliant, secure, and incredibly user-friendly. The IoT integration for real-time patient monitoring exceeded our expectations." 
    },
    { 
      name: "Robert Taylor", 
      position: "VP Engineering", 
      company: "FinanceApp",
      avatar: "https://i.pravatar.cc/150?img=51", 
      rating: 5, 
      image: "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=800&q=80",
      text: "Exceptional security implementation for our fintech platform. Bank-level encryption, multi-factor authentication, and comprehensive audit trails. We have complete confidence in the system's reliability and security." 
    }
  ];

  const handlePrev = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setTimeout(() => setIsAnimating(false), 600);
  };

  const handleNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    setTimeout(() => setIsAnimating(false), 600);
  };

  const handleDotClick = (index) => {
    if (isAnimating || index === currentIndex) return;
    setIsAnimating(true);
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
    setTimeout(() => setIsAnimating(false), 600);
  };

  // Fixed Autoscroll
  useEffect(() => {
    const timer = setInterval(() => {
      if (!isAnimating) {
        setIsAnimating(true);
        setDirection(1);
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
        setTimeout(() => setIsAnimating(false), 600);
      }
    }, 7000);
    
    return () => clearInterval(timer);
  }, [isAnimating, testimonials.length]);

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? '100%' : '-100%',
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction) => ({
      zIndex: 0,
      x: direction < 0 ? '100%' : '-100%',
      opacity: 0
    })
  };

  return (
    <section className="py-5 bg-white overflow-hidden">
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
            <span className="text-xs font-semibold text-gray-900 uppercase">Client Reviews</span>
          </motion.div>
          
          <h2 className="text-5xl md:text-6xl font-light text-gray-900 mb-6 leading-none">
            Success Stories
          </h2>
          
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed font-normal">
            Real transformations from businesses we've partnered with.
          </p>
        </motion.div>

        {/* Carousel Container */}
        <div className="relative">
          <div className="overflow-hidden">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.3 }
                }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center"
              >
                {/* Image Section */}
                <div className="relative h-96 lg:h-[500px] overflow-hidden bg-gray-100 order-2 lg:order-1">
                  <motion.img 
                    src={testimonials[currentIndex].image}
                    alt={testimonials[currentIndex].company}
                    className="w-full h-full object-cover"
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.6 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/70 via-gray-900/20 to-transparent" />
                  
                  {/* Company Badge */}
                  <motion.div 
                    className="absolute bottom-8 left-8 bg-white px-6 py-3 shadow-lg"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    <p className="text-sm font-semibold text-gray-900 tracking-wide">
                      {testimonials[currentIndex].company}
                    </p>
                  </motion.div>
                </div>

                {/* Content Section */}
                <div className="order-1 lg:order-2 lg:pl-12">
                  {/* Stars */}
                  <motion.div 
                    className="flex gap-1 mb-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                      <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" strokeWidth={0} />
                    ))}
                  </motion.div>

                  {/* Quote */}
                  <motion.p 
                    className="text-xl md:text-2xl font-light text-gray-900 mb-8 leading-relaxed"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    style={{textAlign:"justify"}}
                  >
                    "{testimonials[currentIndex].text}"
                  </motion.p>

                  {/* Author */}
                  <motion.div 
                    className="flex items-center gap-4 mb-10"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                  >
                    <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-gray-200 flex-shrink-0">
                      <img 
                        src={testimonials[currentIndex].avatar} 
                        alt={testimonials[currentIndex].name} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg text-gray-900">
                        {testimonials[currentIndex].name}
                      </h4>
                      <p className="text-sm text-gray-600 font-normal">
                        {testimonials[currentIndex].position}
                      </p>
                    </div>
                  </motion.div>

                  {/* Navigation */}
                  <motion.div 
                    className="flex items-center gap-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    <motion.button 
                      onClick={handlePrev}
                      disabled={isAnimating}
                      whileHover={{ scale: isAnimating ? 1 : 1.1 }}
                      whileTap={{ scale: isAnimating ? 1 : 0.95 }}
                      className="w-12 h-12 border border-gray-200 flex items-center justify-center hover:bg-gray-900 hover:text-white hover:border-gray-900 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <ChevronLeft className="w-5 h-5" strokeWidth={1.5} />
                    </motion.button>
                    
                    <motion.button 
                      onClick={handleNext}
                      disabled={isAnimating}
                      whileHover={{ scale: isAnimating ? 1 : 1.1 }}
                      whileTap={{ scale: isAnimating ? 1 : 0.95 }}
                      className="w-12 h-12 border border-gray-200 flex items-center justify-center hover:bg-gray-900 hover:text-white hover:border-gray-900 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
                    </motion.button>

                    {/* Dots Indicator */}
                    <div className="flex gap-2 ml-4">
                      {testimonials.map((_, i) => (
                        <button 
                          key={i} 
                          onClick={() => handleDotClick(i)}
                          disabled={isAnimating || i === currentIndex}
                          className={`h-1.5 rounded-full transition-all duration-300 disabled:cursor-not-allowed ${
                            i === currentIndex 
                              ? 'bg-gray-900 w-8' 
                              : 'bg-gray-300 w-1.5 hover:bg-gray-400 hover:w-2'
                          }`} 
                        />
                      ))}
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Counter */}
        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <p className="text-sm text-gray-500 font-normal">
            <span className="font-semibold text-gray-900">{String(currentIndex + 1).padStart(2, '0')}</span>
            {' '}/{' '}
            <span className="text-gray-400">{String(testimonials.length).padStart(2, '0')}</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
};

// Footer
export const Footer = () => {
  const navigate = useNavigate();

  const handleNavigation = (path) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-50 text-gray-900">
      {/* Main Footer Content */}
      <div className="border-t border-b border-gray-200 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Brand Column - Larger */}
            <div className="lg:col-span-5">
              <img 
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSku5hlURhrqPKulzgxfSVHRRVXtKYXpcA7cA&s" 
                alt="Strydo Logo" 
                className="h-12 mb-6" 
              />
              <h3 className="text-2xl font-light text-gray-900 mb-4 leading-tight">
                Transforming businesses<br />through technology
              </h3>
              <p className="text-sm text-gray-600 mb-8 leading-relaxed font-normal max-w-md">
                We deliver cutting-edge solutions in mobile development, web technologies, cloud services, and digital transformation. Partner with us to accelerate your digital journey.
              </p>
              
              {/* Social Links */}
              <div className="flex gap-3 mb-8">
                {[
                  { Icon: Linkedin, link: 'https://www.linkedin.com/company/strydotech', label: 'LinkedIn' },
                  { Icon: Twitter, link: 'https://x.com/strydo_tech', label: 'Twitter' },
                  { Icon: Facebook, link: 'https://www.facebook.com/Strydotech', label: 'Facebook' },
                  { Icon: Instagram, link: 'https://www.instagram.com/strydo_tech/', label: 'Instagram' }
                ].map(({ Icon, link, label }) => (
                  <a 
                    key={label}
                    href={link}
                    aria-label={label}
                    className="w-10 h-10 bg-gray-900 text-white rounded-md flex items-center justify-center hover:bg-gray-700 transition-all duration-300"
                  >
                    <Icon className="w-4 h-4" strokeWidth={1.5} />
                  </a>
                ))}
              </div>
            </div>

            {/* Links Columns */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8">
              {/* Services */}
              <div>
                <h4 className="text-xs font-semibold text-gray-900 uppercase tracking-wider mb-5">
                  Services
                </h4>
                <ul className="space-y-3">
                  {[
                    { name: 'Android Development', path: '/app-services' },
                    { name: 'Web Development', path: '/web-services' },
                    { name: 'Digital Marketing', path: '/dm-services' },
                    { name: 'ERP Solutions', path: '/erp-services' },
                    { name: 'AWS Cloud', path: '/awsCloud-services' },
                    { name: 'DevOps & Docker', path: '/devOps-services' },
                    { name: 'IoT Solutions', path: '/iot-services' }
                  ].map((service) => (
                    <li key={service.name}>
                      <button 
                        onClick={() => handleNavigation(service.path)}
                        className="text-sm text-gray-600 hover:text-gray-900 font-normal transition-colors cursor-pointer text-left"
                      >
                        {service.name}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Company */}
              <div>
                <h4 className="text-xs font-semibold text-gray-900 uppercase tracking-wider mb-5">
                  Company
                </h4>
                <ul className="space-y-3">
                  {[
                    { name: 'About Us', path: '/about' },
                    { name: 'Careers', path: '#' },
                    { name: 'Portfolio', path: '#' },
                    { name: 'Blog', path: '#' },
                    { name: 'Contact', path: '/contact' }
                  ].map((item) => (
                    <li key={item.name}>
                      <button 
                        onClick={() => handleNavigation(item.path)}
                        className="text-sm text-gray-600 hover:text-gray-900 font-normal transition-colors cursor-pointer text-left"
                      >
                        {item.name}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact */}
              <div>
                <h4 className="text-xs font-semibold text-gray-900 uppercase tracking-wider mb-5">
                  Contact
                </h4>
                <ul className="space-y-4">
                  <li>
                    <div className="flex items-start gap-2 mb-1">
                      <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5 text-gray-500" strokeWidth={1.5} />
                      <span className="text-xs font-semibold text-gray-900 uppercase tracking-wide">
                        Locations
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 font-normal ml-6">
                      Vellore, Tamil Nadu<br />
                      Tirupati, Andhra Pradesh
                    </p>
                  </li>
                  <li>
                    <div className="flex items-start gap-2 mb-1">
                      <Phone className="w-4 h-4 flex-shrink-0 mt-0.5 text-gray-500" strokeWidth={1.5} />
                      <span className="text-xs font-semibold text-gray-900 uppercase tracking-wide">
                        Phone
                      </span>
                    </div>
                    <div className="text-sm text-gray-600 font-normal ml-6">
                      <a href="tel:+919362620620" className="hover:text-gray-900 transition-colors block">
                        +91 9362 620 620
                      </a>
                      <a href="tel:+919538537537" className="hover:text-gray-900 transition-colors block">
                        +91 9538 537 537
                      </a>
                    </div>
                  </li>
                  <li>
                    <div className="flex items-start gap-2 mb-1">
                      <Mail className="w-4 h-4 flex-shrink-0 mt-0.5 text-gray-500" strokeWidth={1.5} />
                      <span className="text-xs font-semibold text-gray-900 uppercase tracking-wide">
                        Email
                      </span>
                    </div>
                    <a 
                      href="mailto:info@strydo.com" 
                      className="text-sm text-gray-600 hover:text-gray-900 font-normal transition-colors ml-6 block"
                    >
                      info@strydo.com
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-gray-100 py-6">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-gray-600 font-normal">
              &copy; 2026 Strydo Solutions. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-xs text-gray-600 hover:text-gray-900 font-normal transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-xs text-gray-600 hover:text-gray-900 font-normal transition-colors">
                Terms & Conditions
              </a>
              <a href="#" className="text-xs text-gray-600 hover:text-gray-900 font-normal transition-colors">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};


/*
export const TestimonialsDesign1 = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const testimonials = [
    { 
      name: "John Smith", 
      position: "CEO", 
      company: "TechCorp",
      avatar: "https://i.pravatar.cc/150?img=12", 
      rating: 5, 
      text: "Outstanding service! They transformed our outdated system into a modern, efficient platform. The team's expertise in ERP solutions helped us streamline operations and reduce costs by 35%. Highly recommended for enterprise solutions." 
    },
    { 
      name: "Sarah Johnson", 
      position: "Marketing Director", 
      company: "GlobalBiz",
      avatar: "https://i.pravatar.cc/150?img=45", 
      rating: 5, 
      text: "The digital marketing campaign exceeded all expectations. Our engagement increased by 300% within three months! Their data-driven approach and creative strategies delivered measurable ROI. A true game-changer for our brand." 
    },
    { 
      name: "Michael Chen", 
      position: "CTO", 
      company: "InnovateLabs",
      avatar: "https://i.pravatar.cc/150?img=33", 
      rating: 5, 
      text: "Professional, responsive, and incredibly skilled. Delivered our mobile app ahead of schedule with zero bugs. The clean code architecture and scalable design exceeded our technical requirements. Best development team we've worked with." 
    },
    { 
      name: "Emily Rodriguez", 
      position: "Product Manager", 
      company: "StartupX",
      avatar: "https://i.pravatar.cc/150?img=47", 
      rating: 5, 
      text: "Game-changer for our business. Their web development expertise helped us scale rapidly and efficiently. The platform handles 10x our original traffic without any performance issues. Exceptional quality and support." 
    },
    { 
      name: "David Kumar", 
      position: "Founder", 
      company: "CloudSolutions",
      avatar: "https://i.pravatar.cc/150?img=15", 
      rating: 5, 
      text: "Seamless cloud migration to AWS with zero downtime. Their DevOps team automated our entire deployment pipeline, reducing release cycles from weeks to hours. Great expertise in cloud architecture and security." 
    },
    { 
      name: "Lisa Thompson", 
      position: "Operations Head", 
      company: "RetailPro",
      avatar: "https://i.pravatar.cc/150?img=26", 
      rating: 5, 
      text: "40% productivity increase with their custom ERP implementation! The system integrates perfectly with our existing workflows. Real-time inventory tracking and automated reporting saved us countless hours. Worth every penny." 
    },
    { 
      name: "James Wilson", 
      position: "Tech Lead", 
      company: "DevHub",
      avatar: "https://i.pravatar.cc/150?img=8", 
      rating: 5, 
      text: "10x faster deployments with their DevOps transformation! CI/CD pipelines, Docker containerization, and infrastructure automation revolutionized our development process. The team's technical depth is truly impressive." 
    },
    { 
      name: "Maria Garcia", 
      position: "Director", 
      company: "HealthTech Inc",
      avatar: "https://i.pravatar.cc/150?img=32", 
      rating: 5, 
      text: "Robust healthcare management system that revolutionized our patient care. HIPAA-compliant, secure, and incredibly user-friendly. The IoT integration for real-time patient monitoring exceeded our expectations." 
    },
    { 
      name: "Robert Taylor", 
      position: "VP Engineering", 
      company: "FinanceApp",
      avatar: "https://i.pravatar.cc/150?img=51", 
      rating: 5, 
      text: "Exceptional security implementation for our fintech platform. Bank-level encryption, multi-factor authentication, and comprehensive audit trails. We have complete confidence in the system's reliability and security." 
    }
  ];

  useEffect(() => {
    if (!isHovered) {
      const timer = setInterval(() => setCurrentIndex((prev) => (prev + 1) % testimonials.length), 6000);
      return () => clearInterval(timer);
    }
  }, [isHovered, testimonials.length]);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        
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
            <span className="text-xs font-semibold text-gray-900 uppercase">Testimonials</span>
          </motion.div>
          
          <h2 className="text-5xl md:text-6xl font-light text-gray-900 mb-6 leading-none">
            Client Success Stories
          </h2>
          
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed font-normal">
            Hear from businesses we've helped transform through technology.
          </p>
        </motion.div>

        <div 
          className="relative"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="bg-gray-50 border border-gray-200 p-12 relative overflow-hidden group"
            >
              
              <div className="absolute top-8 left-8 text-gray-200 opacity-50">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="currentColor">
                  <path d="M12 21.35l-3.55-3.55-1.4 1.42L12 24.16l7.05-7.05-1.4-1.42L12 21.35zm12 0l-3.55-3.55-1.4 1.42L24 24.16l7.05-7.05-1.4-1.42L24 21.35z"/>
                </svg>
              </div>

              <div className="flex gap-1 mb-6 relative z-10">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" strokeWidth={0} />
                ))}
              </div>

              <p className="text-xl md:text-2xl font-light text-gray-900 mb-10 leading-relaxed relative z-10">
                "{testimonials[currentIndex].text}"
              </p>

              <div className="flex items-center gap-4 relative z-10">
                <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-gray-200">
                  <img 
                    src={testimonials[currentIndex].avatar} 
                    alt={testimonials[currentIndex].name} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-semibold text-base text-gray-900">
                    {testimonials[currentIndex].name}
                  </h4>
                  <p className="text-sm text-gray-600 font-normal">
                    {testimonials[currentIndex].position} • {testimonials[currentIndex].company}
                  </p>
                </div>
              </div>

              <motion.div
                className="absolute bottom-0 left-0 right-0 h-1 bg-gray-900"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 6, ease: "linear" }}
                style={{ originX: 0 }}
                key={`accent-${currentIndex}`}
              />
            </motion.div>
          </AnimatePresence>

          <motion.button 
            onClick={() => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)} 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 w-12 h-12 bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-900 hover:text-white hover:border-gray-900 transition-all duration-300 hidden lg:flex"
          >
            <ChevronLeft className="w-5 h-5" strokeWidth={1.5} />
          </motion.button>
          
          <motion.button 
            onClick={() => setCurrentIndex((prev) => (prev + 1) % testimonials.length)} 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 w-12 h-12 bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-900 hover:text-white hover:border-gray-900 transition-all duration-300 hidden lg:flex"
          >
            <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
          </motion.button>

          <div className="flex justify-center gap-2 mt-10">
            {testimonials.map((_, i) => (
              <button 
                key={i} 
                onClick={() => setCurrentIndex(i)} 
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === currentIndex ? 'bg-gray-900 w-8' : 'bg-gray-300 w-1.5 hover:bg-gray-400'
                }`} 
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
*/

/*
export const ToolsSection = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const toolsByCategory = {
    'Frontend': [
      { name: 'React', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg', color: '#61DAFB' },
      { name: 'Next.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg', color: '#000000' },
      { name: 'TypeScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg', color: '#3178C6' },
      { name: 'Tailwind', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg', color: '#06B6D4' }
    ],
    'Backend': [
      { name: 'Node.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg', color: '#339933' },
      { name: 'Python', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg', color: '#3776AB' },
      { name: 'Java', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg', color: '#007396' },
      { name: 'Go', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg', color: '#00ADD8' }
    ],
    'Cloud & DevOps': [
      { name: 'AWS', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg', color: '#FF9900' },
      { name: 'Docker', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg', color: '#2496ED' },
      { name: 'Kubernetes', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg', color: '#326CE5' },
      { name: 'Jenkins', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jenkins/jenkins-original.svg', color: '#D24939' }
    ],
    'Databases': [
      { name: 'MongoDB', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg', color: '#47A248' },
      { name: 'PostgreSQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg', color: '#4169E1' },
      { name: 'MySQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg', color: '#4479A1' },
      { name: 'Redis', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg', color: '#DC382D' }
    ],
    'Mobile': [
      { name: 'Flutter', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg', color: '#02569B' },
      { name: 'React Native', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg', color: '#61DAFB' },
      { name: 'Kotlin', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg', color: '#7F52FF' },
      { name: 'Swift', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swift/swift-original.svg', color: '#FA7343' }
    ],
    'Marketing & Analytics': [
      { name: 'Google Analytics', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg', color: '#E37400' },
      { name: 'SEO Tools', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg', color: '#4285F4' },
      { name: 'Meta Ads', logo: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg', color: '#0668E1' },
      { name: 'HubSpot', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg', color: '#FF7A59' }
    ],
    'IoT & Hardware': [
      { name: 'Arduino', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/arduino/arduino-original.svg', color: '#00979D' },
      { name: 'Raspberry Pi', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/raspberrypi/raspberrypi-original.svg', color: '#A22846' },
      { name: 'MQTT', logo: 'https://upload.wikimedia.org/wikipedia/commons/c/c0/MQTT_logo.svg', color: '#660066' },
      { name: 'ThingSpeak', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/matlab/matlab-original.svg', color: '#0076A8' }
    ],
    'ERP & Business': [
      { name: 'SAP', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/59/SAP_2011_logo.svg', color: '#0FAAFF' },
      { name: 'Salesforce', logo: 'https://upload.wikimedia.org/wikipedia/commons/f/f9/Salesforce.com_logo.svg', color: '#00A1E0' },
      { name: 'Odoo', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a7/Odoo_Official_Logo.png', color: '#714B67' },
      { name: 'Microsoft 365', logo: 'https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg', color: '#D83B01' }
    ]
  };

  const allTools = Object.values(toolsByCategory).flat();

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
      
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div 
            className="inline-block mb-4 px-4 py-1.5 bg-white border border-gray-200"
            style={{ letterSpacing: '0.1em' }}
          >
            <span className="text-xs font-semibold text-gray-900 uppercase">Technology Stack</span>
          </motion.div>
          
          <h2 className="text-5xl md:text-6xl font-light text-gray-900 mb-6 leading-none">
            Tools We Master
          </h2>
          
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed font-normal">
            Cutting-edge technologies powering innovative solutions across all domains.
          </p>
        </motion.div>

        <div className="space-y-16">
          {Object.entries(toolsByCategory).map(([category, tools]) => (
            <div key={category}>
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="mb-8"
              >
                <h3 className="text-2xl font-light text-gray-900 mb-2">{category}</h3>
                <div className="h-px w-16 bg-gray-900" />
              </motion.div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {tools.map((tool, index) => (
                  <motion.div
                    key={tool.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    onHoverStart={() => setHoveredIndex(`${category}-${index}`)}
                    onHoverEnd={() => setHoveredIndex(null)}
                    className="bg-white border border-gray-200 p-8 group relative overflow-hidden"
                    style={{
                      boxShadow: hoveredIndex === `${category}-${index}` 
                        ? '0 20px 60px -12px rgba(0,0,0,0.15)' 
                        : '0 1px 3px rgba(0,0,0,0.05)'
                    }}
                  >
                    
                    <div className="h-16 flex items-center justify-center mb-4">
                      <motion.img 
                        src={tool.logo} 
                        alt={tool.name} 
                        className="w-16 h-16 object-contain"
                        animate={{
                          scale: hoveredIndex === `${category}-${index}` ? 1.1 : 1,
                          rotate: hoveredIndex === `${category}-${index}` ? 5 : 0
                        }}
                        transition={{ duration: 0.3 }}
                        onError={(e) => e.target.style.display = 'none'} 
                      />
                    </div>

                    <p className="text-sm font-medium text-gray-900 text-center">{tool.name}</p>

                    <motion.div
                      className="absolute bottom-0 left-0 right-0 h-1"
                      style={{ backgroundColor: tool.color }}
                      animate={{
                        scaleX: hoveredIndex === `${category}-${index}` ? 1 : 0,
                      }}
                      transition={{ duration: 0.4 }}
                      style={{ originX: 0 }}
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
*/

/*
export const ToolsSection = () => {
  const [hoveredTool, setHoveredTool] = useState(null);

  const tools = [
    // Frontend
    { name: 'React', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg', category: 'Frontend', description: 'UI Library' },
    { name: 'Next.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg', category: 'Frontend', description: 'React Framework' },
    { name: 'TypeScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg', category: 'Frontend', description: 'Type-Safe JS' },
    
    // Backend
    { name: 'Node.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg', category: 'Backend', description: 'JS Runtime' },
    { name: 'Python', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg', category: 'Backend', description: 'Versatile Language' },
    { name: 'Java', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg', category: 'Backend', description: 'Enterprise Apps' },
    
    // Cloud
    { name: 'AWS', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg', category: 'Cloud', description: 'Cloud Platform' },
    { name: 'Azure', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg', category: 'Cloud', description: 'Microsoft Cloud' },
    
    // DevOps
    { name: 'Docker', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg', category: 'DevOps', description: 'Containerization' },
    { name: 'Kubernetes', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg', category: 'DevOps', description: 'Orchestration' },
    
    // Database
    { name: 'MongoDB', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg', category: 'Database', description: 'NoSQL DB' },
    { name: 'PostgreSQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg', category: 'Database', description: 'Relational DB' },
    
    // Mobile
    { name: 'Flutter', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg', category: 'Mobile', description: 'Cross-Platform' },
    { name: 'React Native', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg', category: 'Mobile', description: 'Mobile Framework' },
    
    // IoT
    { name: 'Arduino', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/arduino/arduino-original.svg', category: 'IoT', description: 'Hardware Platform' },
    { name: 'Raspberry Pi', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/raspberrypi/raspberrypi-original.svg', category: 'IoT', description: 'Mini Computer' },
    
    // Marketing
    { name: 'Google Ads', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg', category: 'Marketing', description: 'PPC Advertising' },
    { name: 'Analytics', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg', category: 'Marketing', description: 'Data Insights' },
    
    // ERP
    { name: 'SAP', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/59/SAP_2011_logo.svg', category: 'ERP', description: 'Business Suite' },
    { name: 'Salesforce', logo: 'https://upload.wikimedia.org/wikipedia/commons/f/f9/Salesforce.com_logo.svg', category: 'ERP', description: 'CRM Platform' }
  ];

  return (
    <section className="py-20 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div 
            className="inline-block mb-4 px-4 py-1.5 bg-white border border-gray-200"
            style={{ letterSpacing: '0.1em' }}
          >
            <span className="text-xs font-semibold text-gray-900 uppercase">Complete Stack</span>
          </motion.div>
          
          <h2 className="text-5xl md:text-6xl font-light text-gray-900 mb-6 leading-none">
            Comprehensive Solutions
          </h2>
          
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed font-normal">
            End-to-end technology expertise covering every aspect of modern digital business.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {tools.map((tool, index) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, y: 20, rotateY: -15 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.03 }}
              onHoverStart={() => setHoveredTool(tool.name)}
              onHoverEnd={() => setHoveredTool(null)}
              className="relative group"
              style={{ perspective: '1000px' }}
            >
              <motion.div
                animate={{
                  rotateY: hoveredTool === tool.name ? 0 : 0,
                  z: hoveredTool === tool.name ? 50 : 0
                }}
                transition={{ duration: 0.4 }}
                className="bg-white border border-gray-200 p-6 h-full flex flex-col items-center justify-center gap-3 relative overflow-hidden"
                style={{
                  transformStyle: 'preserve-3d',
                  boxShadow: hoveredTool === tool.name 
                    ? '0 20px 60px -12px rgba(0,0,0,0.25)' 
                    : '0 1px 3px rgba(0,0,0,0.05)'
                }}
              >
                
                <motion.div
                  className="absolute top-2 right-2 px-2 py-1 bg-gray-50 border border-gray-200"
                  animate={{
                    opacity: hoveredTool === tool.name ? 1 : 0,
                    scale: hoveredTool === tool.name ? 1 : 0.8
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="text-xs font-medium text-gray-600">{tool.category}</span>
                </motion.div>

                <motion.div 
                  className="w-16 h-16 flex items-center justify-center"
                  animate={{
                    scale: hoveredTool === tool.name ? 1.2 : 1,
                    rotate: hoveredTool === tool.name ? 360 : 0
                  }}
                  transition={{ duration: 0.6 }}
                >
                  <img 
                    src={tool.logo} 
                    alt={tool.name} 
                    className="max-w-full max-h-full object-contain"
                    onError={(e) => e.target.style.display = 'none'} 
                  />
                </motion.div>

                <h4 className="text-sm font-semibold text-gray-900 text-center">{tool.name}</h4>

                <motion.p
                  className="text-xs text-gray-500 font-normal text-center"
                  animate={{
                    opacity: hoveredTool === tool.name ? 1 : 0,
                    y: hoveredTool === tool.name ? 0 : 10
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {tool.description}
                </motion.p>

                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-gray-900/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ pointerEvents: 'none' }}
                />
              </motion.div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-sm text-gray-600 font-normal">
            <span className="font-semibold text-gray-900">{tools.length}+</span> technologies • 
            <span className="font-semibold text-gray-900 ml-2">8</span> categories • 
            <span className="font-semibold text-gray-900 ml-2">100%</span> coverage
          </p>
        </motion.div>
      </div>
    </section>
  );
};
*/