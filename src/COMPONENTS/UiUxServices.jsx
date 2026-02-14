import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Footer } from './FeaturesSection';
import {
  ChevronDown, Code, Smartphone, TrendingUp, Cloud, Server, Database, Cpu, Globe, Boxes,
  Shield, Zap, Users, Award, Star, ArrowRight, Linkedin, Twitter, Facebook, Instagram,
  Mail, Phone, MapPin, ChevronLeft, ChevronRight, CheckCircle, Target, Clock, ThumbsUp,
  Lightbulb, Menu, X, ExternalLink, Sparkles, Rocket, Heart, Briefcase, Layout, BarChart3,
  Lock, Layers, GitBranch, Monitor, Wifi, Settings, Brain, Activity, ShieldCheck,
  Smartphone as MobileIcon, PenTool, Eye, MousePointer, Search, Grid, Palette, Plus
} from 'lucide-react';

/* ═══════════════════════════════════════════════════
   TOPBAR — UNCHANGED
═══════════════════════════════════════════════════ */
const TopBar = () => {
  const navigate = useNavigate();
  const [isPaused, setIsPaused] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const offers = [
    { text: "🎉 Get 20% OFF on ERP Solutions - Limited Time!", route: "/erp-services" },
    { text: "🚀 Free Cloud Migration Consultation Available", route: "/awsCloud-services" },
    { text: "💼 Special Discount on Digital Marketing Packages", route: "/dm-services" },
    { text: "🔥 IoT Solutions Starting at Rs. 999", route: "/iot-services" },
    { text: "⚡ Docker & DevOps Services - 15% OFF", route: "/devOps-services" },
    { text: "🌟 Web Development Packages - Book Now!", route: "/web-services" },
  ];

  return (
    <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white py-2.5 fixed top-0 left-0 right-0 z-50 overflow-hidden border-b border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between">
          <motion.a href="tel:+919362620620" whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 text-xs font-medium hover:text-gray-300 transition-colors flex-shrink-0">
            <Phone className="w-3.5 h-3.5" strokeWidth={2} />
            <span className="hidden sm:inline tracking-wide">+91 9362 620 620</span>
            <span className="sm:hidden tracking-wide">Vellore</span>
          </motion.a>
          <div className="flex-1 mx-4 sm:mx-8 overflow-hidden">
            <motion.div
              animate={isPaused ? {} : { x: [0, -2000] }}
              transition={{ x: { repeat: Infinity, repeatType: "loop", duration: 40, ease: "linear" } }}
              className="flex gap-8 sm:gap-12 whitespace-nowrap">
              {[...offers, ...offers, ...offers].map((offer, i) => (
                <span key={i} onClick={() => navigate(offer.route)}
                  onMouseEnter={() => { setIsPaused(true); setHoveredIndex(i); }}
                  onMouseLeave={() => { setIsPaused(false); setHoveredIndex(null); }}
                  className={`text-xs font-medium tracking-wide transition-all duration-300 ${hoveredIndex === i ? 'cursor-pointer text-yellow-300 scale-105'
                    : hoveredIndex !== null ? 'opacity-50' : ''}`}>
                  {offer.text}
                </span>
              ))}
            </motion.div>
          </div>
          <motion.a href="tel:+919538537537" whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 text-xs font-medium hover:text-gray-300 transition-colors flex-shrink-0">
            <Phone className="w-3.5 h-3.5" strokeWidth={2} />
            <span className="hidden sm:inline tracking-wide">+91 9538 537 537</span>
            <span className="sm:hidden tracking-wide">Tirupati</span>
          </motion.a>
        </div>
      </div>
    </div>
  );
};

const HeroSection = () => (
  <section className="relative min-h-screen flex items-center overflow-hidden bg-white">
    <div className="absolute inset-0 z-0">
      <div className="absolute right-0 top-0 w-full sm:w-1/2 h-full">
        <img
          src="https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1200&auto=format&fit=crop&q=80"
          alt="UI/UX Design"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/40 to-transparent sm:from-transparent" />
        <div className="hidden sm:block absolute left-0 top-0 w-px h-full bg-gray-200" />
      </div>
      <div className="sm:hidden absolute inset-0 bg-white/90" />
    </div>
    <div className="relative z-10 mt-10 md:mt-15 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full min-h-screen flex items-center py-24 sm:py-0">
      <div className="max-w-xl">
        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          className="text-sm mt-8 font-semibold tracking-wider text-gray-500 uppercase mb-4"
          style={{ letterSpacing: '0.15em' }}>
          UI / UX Design Services
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl md:text-5xl lg:text-6xl font-light text-gray-900 leading-tight mb-6">
          Design that
          <span className="block font-semibold mt-1">Thinks, Feels,<br className="hidden sm:block" /> Converts.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.25 }}
          className="text-base md:text-lg text-gray-600 leading-relaxed mb-10 max-w-md">
          We design digital experiences that are intuitive, user-centered, and visually compelling — combining research, strategy, and creativity for products that are both functional and delightful.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4">
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
            className="px-8 py-4 bg-gray-900 text-white font-semibold text-base flex items-center justify-center gap-3 group transition-all">
            Start a Project
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </motion.button>
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
            className="px-8 py-4 border border-gray-300 text-gray-700 font-semibold text-base hover:border-gray-900 hover:text-gray-900 transition-all">
            View Our Work
          </motion.button>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
          className="mt-14 flex flex-wrap gap-10">
          {[['200+', 'Projects'], ['98%', 'Satisfaction'], ['12+', 'Years'], ['50+', 'Clients']].map(([val, label], i) => (
            <div key={i}>
              <div className="text-3xl sm:text-4xl font-light text-gray-900">{val}</div>
              <div className="text-xs font-medium tracking-wider text-gray-500 uppercase mt-1"
                style={{ letterSpacing: '0.1em' }}>{label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
    <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }}
      className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
      <ChevronDown className="w-6 h-6 text-gray-400" strokeWidth={1.5} />
    </motion.div>
  </section>
);


const uiuxServices = [
  {
    icon: Search, num: '01', title: 'User Research',
    tag: 'Research',
    short: 'Decisions grounded in real user insight, not guesswork.',
    desc: 'We conduct in-depth discovery sessions — interviews, contextual inquiries, diary studies, and usability tests — to map exactly who your users are, what they need, and where current experiences fail them. We synthesize raw data into actionable personas, empathy maps, and insight reports that every team member can act on. Every pixel that follows traces back to a real human truth.',
  },
  {
    icon: Layout, num: '02', title: 'Wireframing & Prototyping',
    tag: 'Strategy',
    short: 'Structure and logic before a single colour is chosen.',
    desc: 'We build low-fidelity wireframes to establish content hierarchy, navigation logic, and interaction patterns before any visual layer is applied. These evolve into fully interactive, clickable prototypes that simulate the real product. Stakeholders review real flows, not static screenshots. Edge cases surface early. Risk is eliminated before development begins.',
  },
  {
    icon: Smartphone, num: '03', title: 'Mobile & Web UI Design',
    tag: 'Design',
    short: 'Interfaces crafted to the last pixel on every screen.',
    desc: 'We create high-fidelity UI designs for iOS, Android, and responsive web — every element refined for clarity, brand alignment, and delight. Typography scales, colour tokens, spacing systems, and motion principles are defined holistically. The result is a product that feels premium on a 4-inch phone and a 27-inch monitor alike. Our designs don\'t just look good — they perform.',
  },
  {
    icon: Eye, num: '04', title: 'UX Audit & Optimization',
    tag: 'Optimisation',
    short: 'Finding what is silently costing you conversions.',
    desc: 'We conduct a comprehensive heuristic audit of your existing product — reviewing navigation patterns, cognitive load, error states, accessibility, and conversion flows. We layer in session recordings, heatmaps, and user feedback to identify drop-off points and friction zones. You receive a prioritised, evidence-based roadmap of improvements ranked by impact and implementation effort.',
  },
  {
    icon: Grid, num: '05', title: 'Design Systems',
    tag: 'Systems',
    short: 'One source of truth that scales with your product.',
    desc: 'We build token-based design systems that act as the shared language between design and engineering. Component libraries, interaction states, motion guidelines, accessibility rules, and usage documentation are built to Figma and code-ready standards. Teams ship faster, inconsistencies disappear, and onboarding new designers takes days not weeks. Your product stays coherent at any scale.',
  },
  {
    icon: PenTool, num: '06', title: 'Brand & Visual Identity',
    tag: 'Branding',
    short: 'A visual presence that is impossible to forget.',
    desc: 'From the first mark on paper to a complete brand identity system, we define what your brand looks, feels, and sounds like. Logo design, colour philosophy, typographic hierarchy, iconography style, photography direction, and tone-of-voice guidelines are crafted as a unified whole. Every customer touchpoint — digital and physical — carries the same unmistakable confidence and character.',
  },
];

const ServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [hovered, setHovered] = useState(null);

  return (
    <section ref={ref} className="py-5 md:py-10 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
          className="mb-16 md:mb-20">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <p className="text-sm font-semibold tracking-wider text-gray-400 uppercase mb-5"
                style={{ letterSpacing: '0.15em' }}>What We Design</p>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-gray-900 leading-tight">
                Services Built
                <span className="block font-semibold mt-1">Around Your Users</span>
              </h2>
            </div>
            <p className="text-base md:text-lg text-gray-500 max-w-sm leading-relaxed lg:pb-2">
              Six specialised disciplines, one unified goal — a product your users cannot imagine living without.
            </p>
          </div>
        </motion.div>

        {/* 3-column grid of tall cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-gray-200">
          {uiuxServices.map((svc, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              className="relative overflow-hidden cursor-default group"
              style={{ minHeight: '380px' }}>

              {/* Background fill — slides up on hover */}
              <motion.div
                className="absolute inset-0 bg-gray-900"
                initial={{ y: '100%' }}
                animate={{ y: hovered === i ? '0%' : '100%' }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              />

              <div className="relative h-full flex flex-col p-8 md:p-10 bg-white group-hover:bg-transparent transition-colors duration-100">

                {/* Top: number + tag */}
                <div className="flex items-start justify-between mb-8">
                  <span className={`text-4xl md:text-5xl font-light leading-none transition-colors duration-500 ${hovered === i ? 'text-white/15' : 'text-gray-100'}`}>
                    {svc.num}
                  </span>
                  <span className={`text-xs font-semibold tracking-wider uppercase px-3 py-1 border transition-all duration-500 ${hovered === i
                    ? 'border-white/20 text-gray-400 bg-white/5'
                    : 'border-gray-200 text-gray-400 bg-transparent'
                    }`} style={{ letterSpacing: '0.12em' }}>
                    {svc.tag}
                  </span>
                </div>

                {/* Icon */}
                <div
                  className={`w-14 h-14 flex items-center justify-center mb-7 transition-all duration-500 ${hovered === i ? 'bg-transparent border-none' : 'border border-gray-200 bg-white'
                    }`}
                >
                  {hovered !== i && (
                    <svc.icon
                      className="w-6 h-6 text-gray-600 transition-colors duration-500"
                      strokeWidth={1.5}
                    />
                  )}
                </div>
                <h3 className={`text-xl md:text-2xl font-normal mb-3 transition-colors duration-500 ${hovered === i ? '' : 'text-gray-900'}`}>
                  {svc.title}
                </h3>
                <motion.p
                  animate={{ opacity: hovered === i ? 0 : 1, height: hovered === i ? 0 : 'auto' }}
                  transition={{ duration: 0.25 }}
                  className={`text-sm text-gray-500 leading-relaxed overflow-hidden`}>
                  {svc.short}
                </motion.p>

                {/* Full desc — slides in on hover */}
                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: hovered === i ? 1 : 0, y: hovered === i ? 0 : 12 }}
                  transition={{ duration: 0.4, delay: hovered === i ? 0.15 : 0 }}
                  style={{textAlign:'justify'}}
                  className="text-sm text-gray-300 leading-relaxed absolute bottom-16 left-8 right-8 md:left-10 md:right-10">
                  {svc.desc}
                </motion.p>

                {/* Bottom CTA */}
                <div className="mt-auto pt-6">
                  <motion.div
                    className="flex items-center gap-3"
                    animate={{ opacity: hovered === i ? 1 : 0.3 }}
                    transition={{ duration: 0.3 }}>
                    <div className={`h-px w-6 transition-colors duration-500 ${hovered === i ? 'bg-white' : 'bg-gray-400'}`} />
                    <span className={`text-xs font-semibold tracking-wider uppercase transition-colors duration-500 ${hovered === i ? 'text-gray-300' : 'text-gray-400'}`}
                      style={{ letterSpacing: '0.12em' }}>Explore</span>
                    <ArrowRight className={`w-3.5 h-3.5 transition-colors duration-500 ${hovered === i ? 'text-white' : 'text-gray-400'}`} strokeWidth={1.5} />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};


const processSteps = [
  {
    num: '01', title: 'Discovery',
    desc: 'We start by understanding your business goals, target audience, and competitive landscape through structured workshops, stakeholder interviews, and market research. Nothing moves forward until everyone is aligned. This phase establishes a shared strategic foundation — the brief, the constraints, the success metrics — so every design decision that follows has a clear rationale.',
    tags: ['Stakeholder workshops', 'Business goals', 'Competitive analysis', 'Success metrics'],
    icon: Target,
  },
  {
    num: '02', title: 'Research & Strategy',
    desc: 'Through user interviews, behavioural analysis, persona development, and journey mapping, we convert raw observations into a strategic design direction. We identify the critical moments in the user\'s experience, the jobs they are trying to accomplish, and the gaps your product can uniquely fill. Strategy is the filter through which every design decision is made.',
    tags: ['User personas', 'Journey mapping', 'Behavioural analysis', 'Design strategy'],
    icon: Brain,
  },
  {
    num: '03', title: 'Wireframing',
    desc: 'Low-fidelity wireframes map out information architecture, content hierarchy, and navigation logic before any colour or imagery enters the picture. We iterate rapidly, testing assumptions on paper before they become expensive in code. Clients co-create at this stage — commenting, reshaping, and validating in real time so the blueprint is agreed before the build begins.',
    tags: ['Information architecture', 'Content hierarchy', 'Navigation flows', 'Rapid iteration'],
    icon: Layout,
  },
  {
    num: '04', title: 'Visual Design',
    desc: 'Wireframes transform into polished, high-fidelity UI designs with a cohesive typography system, curated colour palette, refined iconography, and pixel-perfect component specifications. Motion principles, loading states, and micro-interaction definitions are included at this stage so developers receive complete guidance — not just static screens.',
    tags: ['High-fidelity mockups', 'Typography system', 'Colour palette', 'Motion design'],
    icon: Palette,
  },
  {
    num: '05', title: 'Prototyping & Testing',
    desc: 'We build fully interactive prototypes that simulate the real product experience — tap targets, transitions, loading states, and all. These are tested with real users in moderated and unmoderated sessions. Every session is recorded, every insight is catalogued, and every finding feeds directly into a refinement cycle that continues until the product is validated and ready to build.',
    tags: ['Clickable prototypes', 'User testing sessions', 'Session analysis', 'Iterative refinement'],
    icon: MousePointer,
  },
  {
    num: '06', title: 'Handoff & Support',
    desc: 'We deliver developer-ready Figma files with complete annotations, spacing specifications, interaction notes, and a comprehensive design token library. Our team remains active throughout the engineering sprint to review implementation in staging, answer questions, approve final screens, and ensure the shipped product matches the approved designs with precision.',
    tags: ['Dev-ready files', 'Design tokens', 'QA in staging', 'Ongoing support'],
    icon: CheckCircle,
  },
];

const ProcessSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const [hovered, setHovered] = useState(null);

  return (
    <section ref={ref} className="py-5 md:py-8 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
          className="mb-16 md:mb-20">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <p className="text-sm font-semibold tracking-wider text-gray-400 uppercase mb-5"
                style={{ letterSpacing: '0.15em' }}>How We Work</p>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-gray-900 leading-tight">
                Our Design
                <span className="block font-semibold mt-1">Process</span>
              </h2>
            </div>
            <p className="text-base md:text-lg text-gray-500 max-w-sm leading-relaxed lg:pb-2">
              Six rigorous, interconnected phases — each building on the last to produce products that are thoroughly considered and beautifully executed.
            </p>
          </div>
        </motion.div>

        {/* Steps — alternating left / right layout */}
        <div className="space-y-0 divide-y divide-gray-100">
          {processSteps.map((step, i) => {
            const isEven = i % 2 === 0;
            const isHovered = hovered === i;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 32 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.09 }}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                className={`group relative flex flex-col md:flex-row gap-0 transition-all duration-300 cursor-default overflow-hidden
                  ${isHovered ? 'bg-gray-50' : 'bg-white'}`}>

                {/* Animated left border accent */}
                <motion.div
                  className="absolute left-0 top-0 bottom-0 w-0.5 bg-gray-900"
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: isHovered ? 1 : 0 }}
                  transition={{ duration: 0.35 }}
                  style={{ originY: 0 }}
                />

                {/* ── Left col: step number block ── */}
                <div className={`md:w-72 lg:w-80 flex-shrink-0 px-8 md:pl-10 md:pr-0 pt-10 md:pt-12 pb-4 md:pb-12 flex flex-col justify-between
                  ${!isEven ? 'md:order-2' : ''}`}>
                  <div>
                    <motion.div
                      className="text-7xl md:text-8xl lg:text-9xl font-light leading-none select-none"
                      animate={{ color: isHovered ? '#111827' : '#f3f4f6' }}
                      transition={{ duration: 0.35 }}>
                      {step.num}
                    </motion.div>
                  </div>
                  {/* Icon */}
                  <div className={`mt-6 md:mt-auto w-12 h-12 border flex items-center justify-center transition-all duration-400 ${isHovered ? 'bg-gray-900 border-gray-900' : 'bg-white border-gray-200'
                    }`}>
                    <step.icon className={`w-5 h-5 transition-colors duration-400 ${isHovered ? 'text-white' : 'text-gray-500'}`} strokeWidth={1.5} />
                  </div>
                </div>

                {/* Vertical divider — desktop only */}
                <div className={`hidden md:block w-px bg-gray-100 flex-shrink-0 my-10 ${!isEven ? 'md:order-1 md:ml-auto' : ''}`} />

                {/* ── Right col: content ── */}
                <div className={`flex-1 px-8 md:px-12 lg:px-16 pt-4 md:pt-12 pb-10 md:pb-12
                  ${!isEven ? 'md:order-0 md:pl-10 md:pr-12 lg:pr-16' : ''}`}>
                  <p className="text-xs font-semibold tracking-wider text-gray-400 uppercase mb-4"
                    style={{ letterSpacing: '0.15em' }}>Step {step.num}</p>
                  <h3 className={`text-2xl md:text-3xl font-normal mb-5 transition-colors duration-300 ${isHovered ? 'text-gray-900' : 'text-gray-800'}`}>
                    {step.title}
                  </h3>
                  <p className="text-sm md:text-base text-gray-500 leading-relaxed mb-8 max-w-xl">
                    {step.desc}
                  </p>
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {step.tags.map((tag, t) => (
                      <motion.span
                        key={t}
                        animate={{
                          backgroundColor: isHovered ? '#111827' : '#f9fafb',
                          color: isHovered ? '#d1d5db' : '#6b7280',
                          borderColor: isHovered ? '#374151' : '#e5e7eb',
                        }}
                        transition={{ duration: 0.3, delay: isHovered ? t * 0.04 : 0 }}
                        className="text-xs font-medium px-3 py-1.5 border"
                        style={{ letterSpacing: '0.06em' }}>
                        {tag}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const projects = [
  {
    num: '01', title: 'E-Commerce Mobile App', tag: 'Mobile App',
    desc: 'A user-friendly shopping experience redesigned from the ground up — simplified category navigation, intelligent search with filters, a streamlined wishlist flow, and a frictionless 3-step checkout. We mapped 47 unique user journeys before a single screen was designed. The result: a 34% reduction in cart abandonment and a 22% increase in repeat purchases within 60 days of launch.',
    img: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1600&auto=format&fit=crop&q=85',
  },
  {
    num: '02', title: 'SaaS Analytics Dashboard', tag: 'Dashboard',
    desc: 'A complex multi-source data platform distilled into an interface that feels simple. Customisable widget grids, role-based views for executives versus analysts, drill-down charts, and a natural-language query bar make data accessible to every team member. Handles millions of data points daily without cognitive overload. Time-to-insight reduced by 60% post-launch.',
    img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1400&auto=format&fit=crop&q=85',
  },
  {
    num: '03', title: 'Food Delivery Application', tag: 'Mobile App',
    desc: 'From app-open to order confirmed in under 90 seconds — that was the design brief. We rebuilt the entire discovery and ordering flow around speed, with smart reorder suggestions, a persistent cart, one-tap saved addresses, and a real-time GPS tracker styled as a living map. Restaurant partners saw a 28% increase in order frequency from returning customers.',
    img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1400&auto=format&fit=crop&q=85',
  },
  {
    num: '04', title: 'Healthcare Appointment Platform', tag: 'Web Platform',
    desc: 'A secure, fully accessible platform where patients book appointments, view lab results, message doctors, and manage prescriptions from a single dashboard. Designed with WCAG 2.1 AA compliance, large tap targets, and high-contrast modes throughout. Reduced appointment no-show rates by 41% through integrated smart reminders and pre-visit digital intake forms.',
    img: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1400&auto=format&fit=crop&q=85',
  },
  {
    num: '05', title: 'Personal Finance Tracker', tag: 'Mobile App',
    desc: 'A beautifully minimal finance app that automatically categorises every transaction, surfaces spending patterns through animated charts, and sets intelligent adaptive budget alerts. Designed for users who want clarity, not complexity. The onboarding flow connects a bank account in 4 taps. Average session length: 2 minutes. User retention at 90 days: 68% — well above industry average.',
    img: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1400&auto=format&fit=crop&q=85',
  },
];

const ProjectCard = ({ proj, i, height, isInView }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay: i * 0.1 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative overflow-hidden cursor-pointer"
      style={{ height }}>

      {/* Background image with zoom */}
      <motion.div
        className="absolute inset-0"
        animate={{ scale: hovered ? 1.07 : 1 }}
        transition={{ duration: 0.85, ease: [0.25, 0.46, 0.45, 0.94] }}>
        <img src={proj.img} alt={proj.title} className="w-full h-full object-cover" />
      </motion.div>

      {/* Permanent dark gradient — always visible */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

      {/* Hover overlay — slides up from bottom */}
      <motion.div
        className="absolute inset-0 flex flex-col justify-end pointer-events-none"
        style={{ background: 'rgba(10,10,10,0.93)' }}
        initial={{ y: '100%' }}
        animate={{ y: hovered ? '0%' : '100%' }}
        transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }}>
        <div className="p-7 sm:p-9 md:p-10">
          <p className="text-xs font-semibold tracking-wider text-gray-400 uppercase mb-3"
            style={{ letterSpacing: '0.18em' }}>{proj.tag}</p>
          <h3 className="text-2xl md:text-3xl lg:text-4xl font-normal text-white mb-5 leading-tight">{proj.title}</h3>
          <p className="text-sm md:text-base text-gray-300 leading-relaxed mb-8 max-w-2xl">{proj.desc}</p>
          <div className="flex items-center gap-4">
            <div className="h-px bg-white/40 w-8" />
            <span className="text-xs font-semibold tracking-wider text-gray-300 uppercase"
              style={{ letterSpacing: '0.15em' }}>View Case Study</span>
            <ArrowRight className="w-4 h-4 text-white" strokeWidth={1.5} />
          </div>
        </div>
      </motion.div>

      {/* Default bottom title bar — fades on hover */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 pointer-events-none"
        animate={{ opacity: hovered ? 0 : 1 }}
        transition={{ duration: 0.25 }}>
        <p className="text-xs font-semibold tracking-wider text-white/50 uppercase mb-2"
          style={{ letterSpacing: '0.14em' }}>{proj.tag}</p>
        <h3 className="text-xl md:text-2xl font-normal text-white">{proj.title}</h3>
      </motion.div>

      {/* Number badge top-left */}
      <div className="absolute top-5 left-5 pointer-events-none">
        <motion.span
          animate={{
            backgroundColor: hovered ? '#ffffff' : 'rgba(0,0,0,0.4)',
            color: hovered ? '#111827' : 'rgba(255,255,255,0.65)',
          }}
          transition={{ duration: 0.3 }}
          className="block text-xs font-semibold tracking-wider uppercase px-3 py-1.5"
          style={{ letterSpacing: '0.14em' }}>
          {proj.num}
        </motion.span>
      </div>
    </motion.div>
  );
};

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section ref={ref} className="py-5 md:py-8 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
          className="mb-12 md:mb-16">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <p className="text-sm font-semibold tracking-wider text-gray-400 uppercase mb-5"
                style={{ letterSpacing: '0.15em' }}>Sample Projects</p>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-gray-900 leading-tight">
                Work That
                <span className="block font-semibold mt-1">Speaks for Itself</span>
              </h2>
            </div>
            <p className="text-base md:text-lg text-gray-500 max-w-sm leading-relaxed lg:pb-2">
              Five real products, five distinct challenges — all solved with the same obsessive attention to the user. Hover each project to read the full story.
            </p>
          </div>
        </motion.div>

        {/* Row 1 — Full-width featured card, very tall */}
        <div className="mb-4">
          <ProjectCard proj={projects[0]} i={0} height="700px" isInView={isInView} />
        </div>

        {/* Row 2 — Two equal tall cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          <ProjectCard proj={projects[1]} i={1} height="560px" isInView={isInView} />
          <ProjectCard proj={projects[2]} i={2} height="560px" isInView={isInView} />
        </div>

        {/* Row 3 — Two equal cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <ProjectCard proj={projects[3]} i={3} height="480px" isInView={isInView} />
          <ProjectCard proj={projects[4]} i={4} height="480px" isInView={isInView} />
        </div>
      </div>
    </section>
  );
};

const UIUXServices = () => (
  <div className="min-h-screen bg-white overflow-x-hidden">
    <TopBar />
    <Navbar />
    <div className="pt-[52px]">
      <HeroSection />
      <ServicesSection />
      <ProcessSection />
      <ProjectsSection />
    </div>
    <Footer />
  </div>
);

export default UIUXServices;