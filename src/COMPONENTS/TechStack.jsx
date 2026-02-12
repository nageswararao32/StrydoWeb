import { motion, useAnimationControls } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Code2, Cpu, Database, Cloud, Zap, TrendingUp, ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';

const TechStackDesign2 = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [activeCategory, setActiveCategory] = useState('All');

  // Technologies with real logos
  const technologies = [
    { name: 'React', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg', category: 'Frontend', color: 'from-cyan-500 to-blue-500' },
    { name: 'Node.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg', category: 'Backend', color: 'from-green-500 to-emerald-500' },
    { name: 'Python', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg', category: 'Backend', color: 'from-blue-500 to-indigo-500' },
    { name: 'Java', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg', category: 'Backend', color: 'from-red-500 to-orange-500' },
    { name: 'AWS', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg', category: 'Cloud', color: 'from-orange-500 to-yellow-500' },
    { name: 'Docker', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg', category: 'DevOps', color: 'from-blue-500 to-cyan-500' },
    { name: 'Kubernetes', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg', category: 'DevOps', color: 'from-blue-600 to-indigo-600' },
    { name: 'MongoDB', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg', category: 'Database', color: 'from-green-600 to-emerald-600' },
    { name: 'PostgreSQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg', category: 'Database', color: 'from-blue-500 to-sky-500' },
    { name: 'TypeScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg', category: 'Frontend', color: 'from-blue-600 to-blue-700' },
    { name: 'Angular', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg', category: 'Frontend', color: 'from-red-600 to-pink-600' },
    { name: 'Vue.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg', category: 'Frontend', color: 'from-green-500 to-teal-500' },
    { name: 'Redis', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg', category: 'Database', color: 'from-red-500 to-rose-500' },
    { name: 'GraphQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/graphql/graphql-plain.svg', category: 'Backend', color: 'from-pink-500 to-purple-500' },
    { name: 'TensorFlow', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg', category: 'AI/ML', color: 'from-orange-500 to-amber-500' },
    { name: 'Firebase', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg', category: 'Cloud', color: 'from-yellow-500 to-orange-500' },
  ];

  const categories = ['All', 'Frontend', 'Backend', 'Database', 'Cloud', 'DevOps', 'AI/ML'];

  const filteredTech = activeCategory === 'All' 
    ? technologies 
    : technologies.filter(tech => tech.category === activeCategory);

  const duplicatedTech = [...filteredTech, ...filteredTech, ...filteredTech];

  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const getCategoryIcon = (category) => {
    switch(category) {
      case 'Frontend': return <Code2 className="w-4 h-4" />;
      case 'Backend': return <Cpu className="w-4 h-4" />;
      case 'Database': return <Database className="w-4 h-4" />;
      case 'Cloud': return <Cloud className="w-4 h-4" />;
      case 'DevOps': return <Zap className="w-4 h-4" />;
      default: return <TrendingUp className="w-4 h-4" />;
    }
  };

  return (
    <section ref={ref} className="py-24 bg-gradient-to-br from-orange-50/40 via-white to-orange-50/40 relative overflow-hidden">
      
      {/* Animated Wave Background */}
      <div className="absolute inset-0 overflow-hidden opacity-30">
        <svg className="absolute w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="wave-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#fb923c" stopOpacity="0.3" />
              <stop offset="50%" stopColor="#f97316" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#fb923c" stopOpacity="0.3" />
            </linearGradient>
          </defs>
          <motion.path
            d="M0,100 Q250,50 500,100 T1000,100 T1500,100 T2000,100 V200 H0 Z"
            fill="url(#wave-gradient)"
            animate={{
              d: [
                "M0,100 Q250,50 500,100 T1000,100 T1500,100 T2000,100 V200 H0 Z",
                "M0,100 Q250,150 500,100 T1000,100 T1500,100 T2000,100 V200 H0 Z",
                "M0,100 Q250,50 500,100 T1000,100 T1500,100 T2000,100 V200 H0 Z",
              ],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.path
            d="M0,150 Q300,100 600,150 T1200,150 T1800,150 T2400,150 V250 H0 Z"
            fill="url(#wave-gradient)"
            opacity="0.5"
            animate={{
              d: [
                "M0,150 Q300,100 600,150 T1200,150 T1800,150 T2400,150 V250 H0 Z",
                "M0,150 Q300,200 600,150 T1200,150 T1800,150 T2400,150 V250 H0 Z",
                "M0,150 Q300,100 600,150 T1200,150 T1800,150 T2400,150 V250 H0 Z",
              ],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </svg>
      </div>

      {/* Floating gradient orbs */}
      <motion.div
        animate={{
          rotate: 360,
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-orange-200 to-orange-300 rounded-full blur-3xl opacity-30"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
          }}
          className="text-center mb-16"
        >
          <motion.div variants={fadeInUp} className="inline-block mb-4">
            <div className="px-5 py-2 bg-white/90 backdrop-blur-sm text-orange-700 rounded-full text-sm font-bold border-2 border-orange-300 shadow-lg inline-flex items-center gap-2">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              >
                <Cpu className="w-4 h-4" />
              </motion.div>
              Tech Stack
            </div>
          </motion.div>

          <motion.h2
            variants={fadeInUp}
            className="text-5xl sm:text-6xl font-extrabold text-gray-900 mb-6"
          >
            Technologies <span className="bg-gradient-to-r from-orange-500 to-orange-700 bg-clip-text text-transparent">We Master</span>
          </motion.h2>

          <motion.p
            variants={fadeInUp}
            className="text-xl text-gray-600 max-w-3xl mx-auto font-medium"
          >
            Leveraging cutting-edge technologies to build powerful, scalable solutions
          </motion.p>
        </motion.div>

        {/* Category Filter Pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-3 mb-12"
        >
          {categories.map((category, i) => (
            <motion.button
              key={category}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ delay: i * 0.05 + 0.3, duration: 0.4 }}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(category)}
              className={`
                px-5 py-2.5 text-sm font-bold uppercase tracking-wide transition-all duration-300 flex items-center gap-2
                ${activeCategory === category
                  ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg shadow-orange-500/30'
                  : 'bg-white text-gray-700 border-2 border-orange-200 hover:border-orange-400'
                }
              `}
            >
              {getCategoryIcon(category)}
              <span>{category}</span>
              {activeCategory === category && (
                <motion.div
                  layoutId="active-pill"
                  className="absolute inset-0 bg-gradient-to-r from-orange-500 to-orange-600 -z-10"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
            </motion.button>
          ))}
        </motion.div>

        {/* Infinite Scrolling Tech Logos */}
        <div className="relative mb-16">
          {/* Gradient Overlays */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white via-orange-50/40 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white via-orange-50/40 to-transparent z-10 pointer-events-none" />

          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="overflow-hidden py-8"
          >
            <motion.div
              key={activeCategory}
              animate={{
                x: [0, -(filteredTech.length * 176)],
              }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: 'loop',
                  duration: filteredTech.length * 3,
                  ease: 'linear',
                },
              }}
              className="flex space-x-8"
            >
              {duplicatedTech.map((tech, idx) => (
                <motion.div
                  key={`${tech.name}-${idx}`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: (idx % filteredTech.length) * 0.03 }}
                  whileHover={{ 
                    scale: 1.15, 
                    y: -12, 
                    rotate: 5,
                    transition: { duration: 0.3 }
                  }}
                  className="flex-shrink-0 group relative"
                >
                  {/* Hover glow */}
                  <motion.div
                    className={`absolute -inset-2 bg-gradient-to-r ${tech.color} opacity-0 group-hover:opacity-50 blur-xl transition-opacity duration-300`}
                  />

                  <div className="relative flex flex-col items-center justify-center w-40 h-40 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 border-2 border-orange-100 p-6 overflow-hidden">
                    
                    {/* Animated corner accent */}
                    <motion.div
                      className={`absolute top-0 right-0 w-16 h-16 bg-gradient-to-br ${tech.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                      style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 0)' }}
                    />

                    {/* Rotating ring on hover */}
                    <motion.div
                      className="absolute inset-0 border-2 border-transparent group-hover:border-orange-300 rounded-2xl"
                      animate={{
                        rotate: [0, 360],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: 'linear',
                      }}
                      style={{
                        opacity: 0,
                      }}
                      whileHover={{
                        opacity: 0.5,
                      }}
                    />

                    <motion.div
                      animate={{ 
                        rotate: [0, 10, -10, 0],
                      }}
                      transition={{ 
                        duration: 4,
                        repeat: Infinity,
                        ease: 'easeInOut'
                      }}
                      className="w-20 h-20 mb-3 flex items-center justify-center relative"
                    >
                      <img
                        src={tech.logo}
                        alt={tech.name}
                        className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(tech.name)}&size=100&background=fb923c&color=fff&bold=true`;
                        }}
                      />
                    </motion.div>

                    <span className="text-sm font-bold text-gray-700 group-hover:text-orange-600 transition-colors duration-300 text-center mb-1">
                      {tech.name}
                    </span>

                    <motion.span
                      initial={{ opacity: 0, y: 5 }}
                      whileHover={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2 }}
                      className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 bg-gradient-to-r ${tech.color} text-white opacity-0 group-hover:opacity-100`}
                    >
                      {tech.category}
                    </motion.span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="relative"
        >
          <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-3xl p-8 md:p-12 relative overflow-hidden">
            {/* Animated background pattern */}
            <motion.div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: 'radial-gradient(circle, white 2px, transparent 2px)',
                backgroundSize: '40px 40px',
              }}
              animate={{
                backgroundPosition: ['0px 0px', '40px 40px'],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: 'linear',
              }}
            />

            {/* Floating shapes */}
            <motion.div
              animate={{
                y: [0, -20, 0],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute top-8 right-8 w-20 h-20 border-4 border-white/20 rounded-full"
            />

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex-1">
                <motion.h3
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{ duration: 0.6, delay: 0.7 }}
                  className="text-3xl sm:text-4xl font-extrabold text-white mb-4"
                >
                  Ready to Build Something Amazing?
                </motion.h3>
                <motion.p
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                  className="text-lg text-white/90 max-w-2xl leading-relaxed"
                >
                  Our expert team stays at the forefront of technology, continuously learning and adapting to bring you the most innovative solutions using the latest tools and frameworks.
                </motion.p>
              </div>

              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.6, delay: 0.9 }}
                whileHover={{ scale: 1.05, x: 5 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-3 px-8 py-4 bg-white text-orange-600 font-bold text-sm uppercase tracking-wide rounded-full shadow-xl group"
              >
                <span>Get Started</span>
                <motion.div
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <ArrowRight className="w-5 h-5" />
                </motion.div>
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Tech Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6"
        >
          {[
            { icon: <Code2 className="w-8 h-8" />, number: '16+', label: 'Technologies Mastered', color: 'from-blue-500 to-cyan-500' },
            { icon: <TrendingUp className="w-8 h-8" />, number: '100%', label: 'Code Quality', color: 'from-orange-500 to-red-500' },
            { icon: <Zap className="w-8 h-8" />, number: '24/7', label: 'Support Available', color: 'from-purple-500 to-pink-500' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.9 + i * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-white rounded-2xl p-6 border-2 border-gray-100 hover:border-orange-300 transition-all duration-300 group relative overflow-hidden"
            >
              {/* Hover gradient */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
              />

              <div className="relative z-10 flex items-center gap-4">
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className={`w-16 h-16 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center text-white shadow-lg`}
                >
                  {stat.icon}
                </motion.div>
                <div>
                  <div className="text-3xl font-extrabold text-gray-900 mb-1">
                    {stat.number}
                  </div>
                  <div className="text-sm text-gray-600 font-semibold">
                    {stat.label}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TechStackDesign2;