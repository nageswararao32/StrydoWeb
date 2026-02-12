import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, BadgeCheck, ShieldCheck, Award, Sparkles, Star } from 'lucide-react';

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

const FlipCard = ({ acc, index }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotateY: -15 }}
      whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{
        duration: 0.7,
        delay: index * 0.15,
        ease: [0.16, 1, 0.3, 1],
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      className="relative h-[420px] perspective-1000"
      style={{ perspective: '1000px' }}>
      
      {/* Floating particles */}
      <motion.div
        className="absolute -inset-8 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: isFlipped ? 1 : 0 }}
        transition={{ duration: 0.4 }}>
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${20 + i * 15}%`,
              top: `${10 + i * 12}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.3, 0.8, 0.3],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 2 + i * 0.3,
              repeat: Infinity,
              delay: i * 0.2,
            }}
          />
        ))}
      </motion.div>

      {/* Card container */}
      <motion.div
        className="relative w-full h-full"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformStyle: 'preserve-3d' }}>
        
        {/* FRONT FACE */}
        <div
          className="absolute inset-0 backface-hidden"
          style={{ backfaceVisibility: 'hidden' }}>
          <div className="relative w-full h-full bg-white border-2 border-gray-200 overflow-hidden group">
            
            {/* Gradient glow on hover */}
            <motion.div
              className={`absolute -inset-1 bg-gradient-to-br ${acc.color} opacity-0 blur-xl`}
              animate={{ opacity: isFlipped ? 0.4 : 0 }}
              transition={{ duration: 0.4 }}
            />

            {/* Mouse spotlight effect */}
            <motion.div
              className="absolute w-64 h-64 rounded-full pointer-events-none"
              style={{
                background: 'radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 70%)',
                left: mousePosition.x - 128,
                top: mousePosition.y - 128,
              }}
              animate={{ opacity: isFlipped ? 1 : 0 }}
              transition={{ duration: 0.2 }}
            />

            <div className="relative z-10 h-full flex flex-col bg-white">
              {/* Top gradient bar */}
              <div className={`h-2 bg-gradient-to-r ${acc.color}`} />

              {/* Logo section */}
              <div className="flex-1 flex items-center justify-center p-8 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
                {/* Animated grid background */}
                <motion.div
                  className="absolute inset-0 opacity-[0.03]"
                  style={{
                    backgroundImage: 'linear-gradient(#111 1px, transparent 1px), linear-gradient(90deg, #111 1px, transparent 1px)',
                    backgroundSize: '20px 20px',
                  }}
                  animate={{
                    backgroundPosition: isFlipped ? ['0px 0px', '20px 20px'] : '0px 0px',
                  }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                />

                {/* Star decorations */}
                <motion.div
                  className="absolute top-4 right-4"
                  animate={{
                    rotate: isFlipped ? 360 : 0,
                    scale: isFlipped ? 1.2 : 1,
                  }}
                  transition={{ duration: 0.6 }}>
                  <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                </motion.div>

                <motion.img
                  src={acc.img}
                  alt={acc.name}
                  className={`max-h-40 relative z-10 ${acc.contain ? 'object-contain rounded-lg' : 'object-cover rounded-lg'}`}
                  animate={{
                    scale: isFlipped ? 1.1 : 1,
                    rotateY: isFlipped ? 10 : 0,
                  }}
                  transition={{ duration: 0.6 }}
                  onError={e => { e.currentTarget.style.display = 'none'; }}
                />
              </div>

              {/* Content section */}
              <div className="p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 bg-gradient-to-r ${acc.color} text-white`}>
                    {acc.tag}
                  </span>
                  <Award className="w-5 h-5 text-gray-300" />
                </div>

                <h3 className="text-xl font-semibold text-gray-900">{acc.name}</h3>

                <div className="flex items-center gap-2 text-gray-500">
                  <ShieldCheck className="w-4 h-4" />
                  <span className="text-xs font-semibold uppercase tracking-widest">{acc.badge}</span>
                </div>

                {/* Hover instruction */}
                <motion.div
                  className="flex items-center gap-2 text-gray-400 text-xs pt-2"
                  animate={{
                    opacity: isFlipped ? 0 : [1, 0.5, 1],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}>
                  <Sparkles className="w-3 h-3" />
                  <span>Hover to flip</span>
                </motion.div>
              </div>
            </div>
          </div>
        </div>

        {/* BACK FACE */}
        <div
          className="absolute inset-0 backface-hidden"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
          <div className={`relative w-full h-full bg-gradient-to-br ${acc.color} p-8 flex flex-col justify-between overflow-hidden`}>
            
            {/* Animated background pattern */}
            <motion.div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
                backgroundSize: '30px 30px',
              }}
              animate={{
                backgroundPosition: ['0px 0px', '30px 30px'],
              }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            />

            {/* Glow orbs */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-white/20 rounded-full blur-3xl" />

            <div className="relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: isFlipped ? 1 : 0, y: isFlipped ? 0 : 20 }}
                transition={{ delay: 0.2, duration: 0.4 }}
                className="flex items-center gap-2 mb-4">
                <BadgeCheck className="w-6 h-6 text-white" />
                <span className="text-xs font-bold uppercase tracking-widest text-white/90">
                  {acc.tag}
                </span>
              </motion.div>

              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: isFlipped ? 1 : 0, y: isFlipped ? 0 : 20 }}
                transition={{ delay: 0.3, duration: 0.4 }}
                className="text-2xl font-bold text-white mb-3">
                {acc.name}
              </motion.h3>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: isFlipped ? 1 : 0, y: isFlipped ? 0 : 20 }}
                transition={{ delay: 0.4, duration: 0.4 }}
                className="text-sm text-white/90 leading-relaxed">
                {acc.desc}
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: isFlipped ? 1 : 0, y: isFlipped ? 0 : 20 }}
              transition={{ delay: 0.5, duration: 0.4 }}
              className="relative z-10 flex items-center justify-between pt-4 border-t border-white/20">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-white" />
                <span className="text-xs font-semibold text-white uppercase tracking-widest">
                  {acc.badge}
                </span>
              </div>
              <CheckCircle className="w-5 h-5 text-white" />
            </motion.div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const AccreditationsDesign1 = () => {
  return (
    <section className="py-4 bg-white relative overflow-hidden">
      {/* Animated background elements */}
      <motion.div
        className="absolute top-20 left-10 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="h-px w-10 bg-gray-900" />
            <span className="text-xs font-semibold text-gray-900 uppercase tracking-widest">Recognition & Trust</span>
            <div className="h-px w-10 bg-gray-900" />
          </div>
          <h2 className="text-4xl sm:text-5xl font-light text-gray-900 leading-tight">
            Our <span className="font-semibold">Accreditations</span>
          </h2>
          <p className="mt-4 text-base text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Recognised by leading national bodies — our certifications reflect an unwavering commitment to
            quality, innovation and academic excellence.
          </p>
        </motion.div>

        {/* Trust pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-3 mb-16">
          {accreditations.map((a, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              whileHover={{ scale: 1.05, y: -2 }}
              className={`flex items-center gap-2 px-4 py-2 bg-gradient-to-r ${a.color} text-white font-semibold text-xs uppercase tracking-wide cursor-default select-none relative overflow-hidden`}>
              <motion.div
                className="absolute inset-0 bg-white"
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.6 }}
                style={{ opacity: 0.2 }}
              />
              <CheckCircle className="w-3.5 h-3.5 relative z-10" />
              <span className="relative z-10">{a.name}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {accreditations.map((acc, i) => (
            <FlipCard key={i} acc={acc} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default AccreditationsDesign1;