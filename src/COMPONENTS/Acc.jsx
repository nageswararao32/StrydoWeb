import { useState, useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { CheckCircle, BadgeCheck, ShieldCheck, Award, Sparkles, Star, Verified, Trophy, Medal, Crown } from 'lucide-react';

const accreditations = [
  {
    name: 'ISO Certified',
    tag: 'Quality Standard',
    badge: 'ISO 9001:2015',
    desc: 'Internationally recognised quality management standard ensuring consistent, world-class service delivery across all our operations.',
    img: 'https://strydoprojects.com/wp-content/uploads/2021/02/strydo-Certificate-iso2.png',
    contain: true,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    name: 'Startup India',
    tag: 'Govt. of India',
    badge: 'DPIIT Recognised',
    desc: "Recognised under India's flagship Startup India initiative by the Department for Promotion of Industry and Internal Trade.",
    img: 'https://media.thecivilindia.com/2022/09/startup-india.jpg',
    contain: true,
    color: 'from-orange-500 to-red-500',
  },
  {
    name: 'MSME Registered',
    tag: 'Ministry Certified',
    badge: 'Udyam Cert.',
    desc: 'Officially registered under the Ministry of Micro, Small and Medium Enterprises — a mark of trust, credibility and compliance.',
    img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Emblem_of_India.svg/240px-Emblem_of_India.svg.png',
    contain: true,
    color: 'from-green-500 to-emerald-500',
  },
  {
    name: 'NASSCOM Member',
    tag: 'Industry Association',
    badge: 'Member – NASSCOM',
    desc: 'Proud member of NASSCOM, the premier trade body for the Indian IT and BPM industry, reinforcing our commitment to innovation, global best practices, and technology excellence.',
    img: 'https://strydoprojects.com/wp-content/uploads/2022/05/NASCOM-300x89.png',
    contain: true,
    color: 'from-purple-500 to-pink-500',
  },
  {
    name: 'APSCHE',
    tag: 'AP State Council',
    badge: 'Andhra Pradesh',
    desc: 'Affiliated with Andhra Pradesh State Council of Higher Education, validating our academic excellence across AP institutions.',
    img: 'https://apsche.ap.gov.in/img/APSCHE_Logo.jpg',
    contain: false,
    color: 'from-yellow-500 to-orange-500',
  },
  {
    name: 'AICTE Approved',
    tag: 'Tech. Education',
    badge: 'AICTE',
    desc: 'Approved by the All India Council for Technical Education ensuring the highest academic and technical standards in all our programmes.',
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQIv1GFF1RHBhq1sRn9PdzeG9Y8O_tQ9scmAt4FppPAQ&s',
    contain: true,
    color: 'from-indigo-500 to-blue-500',
  },
];


const AccreditationCard = ({ acc, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  const controls = useAnimation();

  useEffect(() => {
    if (isHovered) {
      controls.start({
        scale: 1.05,
        y: -10,
        transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
      });
    } else {
      controls.start({
        scale: 1,
        y: 0,
        transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
      });
    }
  }, [isHovered, controls]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 60, rotateX: -15 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{
        duration: 0.8,
        delay: index * 0.12,
        ease: [0.16, 1, 0.3, 1],
      }}
      animate={controls}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative"
      style={{ perspective: '1000px' }}>
      
      {/* Glow Effect */}
      <motion.div
        className={`absolute -inset-0.5 bg-gradient-to-br ${acc.color} opacity-0 blur-2xl`}
        animate={{ opacity: isHovered ? 0.6 : 0 }}
        transition={{ duration: 0.4 }}
      />

      {/* Card Container */}
      <div className="relative bg-white border border-gray-200 overflow-hidden h-full">
        
        {/* Animated Corner Accent */}
        <motion.div
          className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${acc.color} opacity-0`}
          animate={{ opacity: isHovered ? 0.1 : 0 }}
          transition={{ duration: 0.4 }}
          style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 0)' }}
        />

        {/* Top Badge Bar */}
        <div className="relative overflow-hidden">
          <motion.div
            className={`h-1 bg-gradient-to-r ${acc.color}`}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.12 + 0.3 }}
            style={{ transformOrigin: 'left' }}
          />
        </div>

        {/* Logo Section */}
        <div className="relative p-8 bg-gradient-to-br from-gray-50 to-white overflow-hidden">
          
          {/* Animated Background Rays */}
          <motion.div
            className="absolute inset-0"
            animate={{
              background: isHovered
                ? `conic-gradient(from ${Date.now() / 50}deg, transparent 0deg, rgba(0,0,0,0.02) 90deg, transparent 180deg, rgba(0,0,0,0.02) 270deg, transparent 360deg)`
                : 'transparent',
            }}
            transition={{ duration: 0.4 }}
          />

          {/* Floating Badge Icon */}
          <motion.div
            className="absolute top-4 right-4"
            animate={{
              rotate: isHovered ? [0, 360] : 0,
              scale: isHovered ? 1.2 : 1,
            }}
            transition={{ duration: 0.6 }}>
            <Verified className={`w-6 h-6 bg-gradient-to-br ${acc.color} bg-clip-text text-transparent`} style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))' }} />
          </motion.div>

          {/* Logo */}
          <div className="relative flex items-center justify-center h-40">
            <motion.img
              src={acc.img}
              alt={acc.name}
              className={`max-h-full relative z-10 ${acc.contain ? 'object-contain' : 'object-cover'}`}
              animate={{
                scale: isHovered ? 1.1 : 1,
                filter: isHovered ? 'brightness(1.1)' : 'brightness(1)',
              }}
              transition={{ duration: 0.4 }}
              onError={e => { e.currentTarget.style.display = 'none'; }}
            />
          </div>
        </div>

        {/* Content Section */}
        <div className="p-6 space-y-4">
          
          {/* Tag Badge */}
          <motion.div
            className="flex items-center justify-between"
            animate={{
              x: isHovered ? 5 : 0,
            }}
            transition={{ duration: 0.3 }}>
            <span className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 bg-gradient-to-r ${acc.color} text-white inline-flex items-center gap-2`}>
              <Crown className="w-3 h-3" />
              {acc.tag}
            </span>
          </motion.div>

          {/* Title */}
          <h3 className="text-xl font-semibold text-gray-900">
            {acc.name}
          </h3>

          {/* Badge Info */}
          <div className="flex items-center gap-2 text-gray-500">
            <ShieldCheck className="w-4 h-4" />
            <span className="text-xs font-semibold uppercase tracking-widest">
              {acc.badge}
            </span>
          </div>

          {/* Description - Shows on Hover */}
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{
              height: isHovered ? 'auto' : 0,
              opacity: isHovered ? 1 : 0,
            }}
            transition={{ duration: 0.4 }}
            className="overflow-hidden">
            <p className="text-sm text-gray-600 leading-relaxed pt-2 border-t border-gray-100">
              {acc.desc}
            </p>
          </motion.div>

          {/* Bottom Icon */}
          <motion.div
            className="flex items-center justify-end pt-2"
            animate={{
              opacity: isHovered ? 1 : 0.3,
            }}
            transition={{ duration: 0.3 }}>
            <Award className={`w-5 h-5 bg-gradient-to-br ${acc.color} bg-clip-text text-transparent`} />
          </motion.div>
        </div>

        {/* Hover Shine Effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
          initial={{ x: '-100%', skewX: -20 }}
          animate={{ x: isHovered ? '200%' : '-100%' }}
          transition={{ duration: 0.8 }}
          style={{ pointerEvents: 'none' }}
        />
      </div>
    </motion.div>
  );
};

const AccreditationsDesign2 = () => {
  return (
    <div className="bg-white">
      <section className="py-4 bg-gradient-to-b from-white via-gray-50 to-white relative overflow-hidden">
        <motion.div
          className="absolute top-20 left-10 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.4, 1],
            x: [0, -30, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16">
            
            <div className="inline-flex items-center gap-3 mb-6">
              <motion.div
                className="h-px w-12 bg-gray-900"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              />
              <span className="text-xs font-semibold text-gray-900 uppercase tracking-widest flex items-center gap-2">
                <Medal className="w-4 h-4" />
                Recognition & Trust
              </span>
              <motion.div
                className="h-px w-12 bg-gray-900"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              />
            </div>

            <h2 className="text-4xl sm:text-5xl font-light text-gray-900 leading-tight mb-6">
              Certified <span className="font-semibold">Excellence</span>
            </h2>
            
            <p className="text-base text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Backed by prestigious certifications and accreditations that validate our commitment to world-class standards in education and service delivery.
            </p>
          </motion.div>

          {/* Floating Badge Pills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="flex flex-wrap items-center justify-center gap-4 mb-20">
            {accreditations.map((a, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 + 0.4, duration: 0.5 }}
                whileHover={{ scale: 1.08, y: -4 }}
                className="relative group cursor-default">
                
                {/* Glow on hover */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-r ${a.color} opacity-0 blur-lg`}
                  whileHover={{ opacity: 0.4 }}
                  transition={{ duration: 0.3 }}
                />

                <div className={`relative flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r ${a.color} text-white font-semibold text-xs uppercase tracking-wide overflow-hidden`}>
                  
                  {/* Animated shine */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                    initial={{ x: '-100%', skewX: -20 }}
                    whileHover={{ x: '200%' }}
                    transition={{ duration: 0.6 }}
                  />

                  <CheckCircle className="w-4 h-4 relative z-10" />
                  <span className="relative z-10">{a.name}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {accreditations.map((acc, i) => (
              <AccreditationCard key={i} acc={acc} index={i} />
            ))}
          </div>

          {/* Bottom Trust Statement */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-20 text-center">
            <div className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-gray-50 to-gray-100 border border-gray-200">
              <ShieldCheck className="w-6 h-6 text-green-600" />
              <span className="text-sm text-gray-700">
                <span className="font-semibold">Trusted by thousands</span> — All certifications verified and up-to-date
              </span>
              <Sparkles className="w-5 h-5 text-yellow-500" />
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default AccreditationsDesign2;