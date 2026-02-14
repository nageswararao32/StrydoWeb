import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import { motion } from 'framer-motion';
import { Footer } from './FeaturesSection';
import { 
  Phone, ArrowUpRight, Server, GitBranch, Boxes, Activity, 
  Zap, Shield, Clock, Users, CheckCircle, Code, Layers,
  Monitor, Settings, Target, Rocket, TrendingUp
} from 'lucide-react';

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
    { text: "🌟 Web Development Packages - Book Now!", route: "/web-services" }
  ];

  const handleOfferClick = (route) => {
    navigate(route);
  };

  return (
    <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white py-2.5 fixed top-0 left-0 right-0 z-50 overflow-hidden border-b border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between">
          <motion.a href="tel:+919362620620" whileHover={{ scale: 1.05 }} className="flex items-center gap-2 text-xs font-medium hover:text-gray-300 transition-colors flex-shrink-0">
            <Phone className="w-3.5 h-3.5" strokeWidth={2} />
            <span className="hidden sm:inline tracking-wide">+91 9362 620 620</span>
            <span className="sm:hidden tracking-wide">Vellore</span>
          </motion.a>

          <div className="flex-1 mx-4 sm:mx-8 overflow-hidden">
            <motion.div animate={isPaused ? {} : { x: [0, -2000] }} transition={{ x: { repeat: Infinity, repeatType: "loop", duration: 40, ease: "linear" } }} className="flex gap-8 sm:gap-12 whitespace-nowrap">
              {[...offers, ...offers, ...offers].map((offer, i) => (
                <span key={i} onClick={() => handleOfferClick(offer.route)} onMouseEnter={() => { setIsPaused(true); setHoveredIndex(i); }} onMouseLeave={() => { setIsPaused(false); setHoveredIndex(null); }} className={`text-xs font-medium tracking-wide transition-all duration-300 ${hoveredIndex === i ? 'cursor-pointer text-yellow-300 scale-105' : hoveredIndex !== null ? 'opacity-50' : ''}`}>
                  {offer.text}
                </span>
              ))}
            </motion.div>
          </div>

          <motion.a href="tel:+919538537537" whileHover={{ scale: 1.05 }} className="flex items-center gap-2 text-xs font-medium hover:text-gray-300 transition-colors flex-shrink-0">
            <Phone className="w-3.5 h-3.5" strokeWidth={2} />
            <span className="hidden sm:inline tracking-wide">+91 9538 537 537</span>
            <span className="sm:hidden tracking-wide">Tirupati</span>
          </motion.a>
        </div>
      </div>
    </div>
  );
};

// Hero Section
const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=1920&q=80')" }} />
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/95 via-purple-900/90 to-gray-900/95" />
      </div>

      <div className="absolute inset-0 overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <motion.div key={i} className="absolute rounded-full bg-white/5" style={{ width: Math.random() * 300 + 50, height: Math.random() * 300 + 50, left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`, }} animate={{ y: [0, Math.random() * 100 - 50], x: [0, Math.random() * 100 - 50], opacity: [0.1, 0.3, 0.1], }} transition={{ duration: Math.random() * 10 + 10, repeat: Infinity, ease: "linear" }} />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="mb-6">
          <span className="inline-block px-4 py-1.5 bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-semibold uppercase tracking-wider backdrop-blur-sm">
            DevOps Solutions
          </span>
        </motion.div>

        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="text-5xl md:text-6xl lg:text-7xl font-light text-white mb-6 leading-tight">
          Accelerate Your <span className="font-normal bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Development</span>
        </motion.h1>

        <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }} className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed">
          Bridge the gap between development and operations with our comprehensive DevOps services. Automate, scale, and deploy with confidence.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6 }} className="flex flex-col sm:flex-row gap-4 justify-center">
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium text-base flex items-center justify-center gap-2 shadow-lg">
            <span>Get Started</span>
            <ArrowUpRight className="w-5 h-5" strokeWidth={2} />
          </motion.button>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 text-white font-medium text-base hover:bg-white/20 transition-colors">
            View Our Work
          </motion.button>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.8 }} className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20">
          {[
            { value: "10x", label: "Faster Deployments" },
            { value: "99.9%", label: "Uptime Guarantee" },
            { value: "50+", label: "Projects Delivered" },
            { value: "24/7", label: "Support Available" }
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-light text-white mb-2">{stat.value}</div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }} className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-white/50 rounded-full" />
        </div>
      </motion.div>
    </section>
  );
};

// DevOps Services Section - Split Layout
const ServicesSection = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const services = [
    {
      icon: GitBranch,
      title: "CI/CD Pipeline Implementation",
      description: "Automated build, test, and deployment pipelines that enable rapid software delivery with zero downtime. Our CI/CD solutions integrate seamlessly with your existing tools and workflows.",
      details: "We implement industry-leading CI/CD practices using Jenkins, GitHub Actions, GitLab CI, and CircleCI. Our pipelines include automated testing, code quality checks, security scanning, and deployment automation across multiple environments.",
      features: ["Automated Testing Integration", "Multi-Environment Deployment", "Rollback Capabilities", "Build Optimization"],
      gradient: "from-blue-500 to-cyan-500",
      bgImage: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=1200&q=80"
    },
    {
      icon: Boxes,
      title: "Container Orchestration",
      description: "Kubernetes and Docker solutions that provide scalable, portable, and resilient containerized applications. We handle everything from containerization to production orchestration.",
      details: "Our container solutions include Docker image optimization, Kubernetes cluster setup, Helm chart management, and service mesh implementation. We ensure your containers run efficiently with proper resource allocation and auto-scaling.",
      features: ["Kubernetes Cluster Management", "Docker Image Optimization", "Auto-scaling Configuration", "Load Balancing"],
      gradient: "from-purple-500 to-pink-500",
      bgImage: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=1200&q=80"
    },
    {
      icon: Server,
      title: "Infrastructure as Code",
      description: "Automate infrastructure provisioning and management using Terraform, AWS CloudFormation, and Ansible. Version control your infrastructure just like application code.",
      details: "We create reusable infrastructure modules, implement multi-cloud strategies, and ensure infrastructure consistency across environments. Our IaC approach includes drift detection, automated compliance checks, and disaster recovery planning.",
      features: ["Terraform Automation", "Multi-Cloud Support", "State Management", "Compliance as Code"],
      gradient: "from-orange-500 to-red-500",
      bgImage: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&q=80"
    },
    {
      icon: Activity,
      title: "Monitoring & Observability",
      description: "Comprehensive monitoring solutions with Prometheus, Grafana, and ELK stack for complete visibility into application performance and infrastructure health.",
      details: "We set up centralized logging, distributed tracing, real-time metrics collection, and intelligent alerting. Our observability solutions help you detect issues before they impact users and provide actionable insights for optimization.",
      features: ["Real-time Metrics Dashboard", "Log Aggregation", "Custom Alert Rules", "Performance Analytics"],
      gradient: "from-green-500 to-emerald-500",
      bgImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80"
    },
    {
      icon: Shield,
      title: "DevSecOps Integration",
      description: "Embed security into every stage of your DevOps pipeline with automated security scanning, vulnerability management, and compliance monitoring.",
      details: "Our DevSecOps approach includes container image scanning, static code analysis, dependency vulnerability checks, secrets management, and automated compliance reporting. Security becomes an enabler, not a bottleneck.",
      features: ["Automated Security Scanning", "Secrets Management", "Compliance Automation", "Threat Detection"],
      gradient: "from-indigo-500 to-blue-500",
      bgImage: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1200&q=80"
    },
    {
      icon: Zap,
      title: "Cloud Migration & Optimization",
      description: "Seamless migration to AWS, Azure, or GCP with cost optimization strategies that reduce infrastructure spending by up to 40%.",
      details: "We assess your current infrastructure, plan migration strategies, execute phased migrations, and continuously optimize cloud resources. Our approach ensures minimal downtime and maximum cost efficiency through right-sizing and reserved instances.",
      features: ["Cloud Assessment", "Migration Strategy", "Cost Optimization", "Performance Tuning"],
      gradient: "from-yellow-500 to-orange-500",
      bgImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&q=80"
    }
  ];

  return (
    <section className="py-5 md:py-8 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-20 md:mb-28">
          <div className="inline-block mb-4 px-4 py-1.5 bg-white border border-gray-200" style={{ letterSpacing: '0.1em' }}>
            <span className="text-xs font-semibold text-gray-900 uppercase">Our Services</span>
          </div>

          <h2 className="text-5xl md:text-6xl lg:text-7xl font-light text-gray-900 mb-6 leading-none">
            DevOps Solutions
          </h2>
          
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Comprehensive DevOps services to streamline your development workflow
          </p>
        </motion.div>

        <div>
          {services.map((item, index) => {
            const isActive = activeIndex === index;
            const isOdd = index % 2 !== 0;
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.7 }}
                onMouseEnter={() => setActiveIndex(index)}
                onMouseLeave={() => setActiveIndex(null)}
                className="relative group mb-0"
              >
                <div className={`grid lg:grid-cols-2 min-h-[500px] bg-white overflow-hidden ${isActive ? 'shadow-2xl' : ''} transition-shadow duration-500`}>
                  
                  <motion.div
                    className={`relative overflow-hidden ${isOdd ? 'lg:order-2' : ''}`}
                    style={{
                      clipPath: window.innerWidth >= 1024 
                        ? (isOdd 
                            ? 'polygon(0 0, 100% 0, 100% 100%, 15% 100%)' 
                            : 'polygon(0 0, 100% 0, 85% 100%, 0 100%)')
                        : 'none'
                    }}
                  >
                    <motion.div
                      className="absolute inset-0 bg-cover bg-center"
                      style={{ backgroundImage: `url(${item.bgImage})` }}
                      animate={{ scale: isActive ? 1.15 : 1 }}
                      transition={{ duration: 0.8 }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-black/60 to-black/80" />
                    
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 0.15, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.08 + 0.3 }}
                      className="absolute top-8 left-8 text-white text-[12rem] md:text-[16rem] font-light leading-none"
                      style={{ userSelect: 'none' }}
                    >
                      {(index + 1).toString().padStart(2, '0')}
                    </motion.div>

                    <div className="absolute bottom-8 left-8">
                      <motion.div
                        animate={{ rotate: isActive ? 360 : 0, scale: isActive ? 1.2 : 1 }}
                        transition={{ duration: 0.8 }}
                        className={`w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br ${item.gradient} flex items-center justify-center`}
                      >
                        <item.icon className="w-8 h-8 md:w-10 md:h-10 text-white" strokeWidth={1.5} />
                      </motion.div>
                    </div>
                  </motion.div>

                  <div className={`relative p-8 md:p-12 lg:p-16 flex flex-col justify-center ${isOdd ? 'lg:order-1' : ''} bg-white`}>
                    
                    <motion.div
                      animate={{ opacity: isActive ? 0.05 : 0 }}
                      transition={{ duration: 0.5 }}
                      className={`absolute inset-0 bg-gradient-to-br ${item.gradient}`}
                    />

                    <div className="relative z-10">
                      <motion.h3
                        animate={{ x: isActive ? (isOdd ? -8 : 8) : 0 }}
                        transition={{ duration: 0.4 }}
                        className="text-3xl md:text-4xl lg:text-5xl font-light text-gray-900 mb-4 leading-tight"
                      >
                        {item.title}
                      </motion.h3>

                      <motion.p
                        animate={{ opacity: isActive ? 1 : 0.8 }}
                        className="text-base md:text-lg text-gray-600 mb-6 leading-relaxed"
                      >
                        {item.description}
                      </motion.p>

                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ 
                          height: isActive ? 'auto' : 0,
                          opacity: isActive ? 1 : 0
                        }}
                        transition={{ duration: 0.4 }}
                        className="overflow-hidden mb-6"
                      >
                        <p className="text-sm md:text-base text-gray-600 leading-relaxed mb-4">
                          {item.details}
                        </p>
                      </motion.div>

                      <motion.div
                        className={`h-1 bg-gradient-to-r ${item.gradient} mb-8`}
                        initial={{ width: 0 }}
                        animate={{ width: isActive ? '100px' : '50px' }}
                        transition={{ duration: 0.5 }}
                      />

                      <div className="grid grid-cols-2 gap-4 mb-6">
                        {item.features.map((feature, fIndex) => (
                          <motion.div
                            key={fIndex}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.08 + fIndex * 0.05 + 0.5 }}
                            whileHover={{ x: 4 }}
                            className="flex items-start gap-2 group/feature"
                          >
                            <motion.div
                              animate={{ scale: isActive ? 1.3 : 1 }}
                              className={`w-1.5 h-1.5 mt-2 bg-gradient-to-br ${item.gradient} flex-shrink-0`}
                            />
                            <span className="text-sm md:text-base text-gray-700 group-hover/feature:text-gray-900 transition-colors">
                              {feature}
                            </span>
                          </motion.div>
                        ))}
                      </div>

                      <motion.div
                        animate={{ x: isActive ? 8 : 0, opacity: isActive ? 1 : 0.7 }}
                        transition={{ duration: 0.3 }}
                        className="inline-flex items-center gap-2 text-sm md:text-base font-medium text-gray-900 cursor-pointer"
                      >
                        <span>Explore Service</span>
                        <ArrowUpRight className="w-5 h-5" strokeWidth={2} />
                      </motion.div>
                    </div>
                  </div>
                </div>

                <motion.div
                  className={`h-0.5 bg-gradient-to-r ${item.gradient}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: isActive ? 1 : 0 }}
                  transition={{ duration: 0.6 }}
                  style={{ transformOrigin: isOdd ? 'right' : 'left' }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// How DevOps Works - Flowing Process
const HowItWorksSection = () => {
  const [hoveredStep, setHoveredStep] = useState(null);

  const steps = [
    {
      number: "01",
      title: "Plan",
      description: "Define features, tasks, and sprint goals collaboratively",
      content: "During the planning phase, development and operations teams collaborate to define project requirements, establish sprint goals, and prioritize features. This involves stakeholder meetings, backlog grooming, and creating detailed user stories with acceptance criteria.",
      icon: Target,
      color: "from-blue-500 to-cyan-500",
      bgImage: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80"
    },
    {
      number: "02",
      title: "Develop",
      description: "Write clean, tested code following best practices",
      content: "Developers write code using modern frameworks and languages, following coding standards and best practices. Version control with Git enables collaboration, branching strategies ensure smooth integration, and peer code reviews maintain quality throughout development.",
      icon: Code,
      color: "from-purple-500 to-pink-500",
      bgImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80"
    },
    {
      number: "03",
      title: "Build",
      description: "Compile and package application with automated builds",
      content: "Automated build systems compile source code, resolve dependencies, and create deployable artifacts. Build tools like Maven, Gradle, or npm ensure consistent compilation across environments. Build artifacts are versioned and stored in artifact repositories for traceability.",
      icon: Settings,
      color: "from-orange-500 to-red-500",
      bgImage: "https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?w=800&q=80"
    },
    {
      number: "04",
      title: "Test",
      description: "Run comprehensive automated testing suites",
      content: "Automated testing frameworks execute unit tests, integration tests, and end-to-end tests to validate functionality. Security scanning identifies vulnerabilities, performance tests ensure scalability, and code quality tools maintain standards. Test results are tracked and reported automatically.",
      icon: CheckCircle,
      color: "from-green-500 to-emerald-500",
      bgImage: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80"
    },
    {
      number: "05",
      title: "Release",
      description: "Prepare application for production deployment",
      content: "Release preparation includes final quality checks, documentation updates, and deployment planning. Release notes are generated, rollback procedures are documented, and deployment windows are scheduled. Configuration management ensures environment-specific settings are properly applied.",
      icon: Rocket,
      color: "from-indigo-500 to-blue-500",
      bgImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80"
    },
    {
      number: "06",
      title: "Deploy",
      description: "Push code to production servers seamlessly",
      content: "Automated deployment pipelines push code to production with zero downtime using blue-green deployments or canary releases. Infrastructure is provisioned automatically, containers are orchestrated, and health checks ensure successful deployment. Rollback mechanisms are ready if needed.",
      icon: Server,
      color: "from-cyan-500 to-blue-500",
      bgImage: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80"
    },
    {
      number: "07",
      title: "Operate",
      description: "Run and manage application infrastructure",
      content: "Operations teams manage running applications, handle scaling based on demand, and ensure high availability. Infrastructure automation maintains consistency, configuration management applies updates, and incident response procedures address issues promptly.",
      icon: Monitor,
      color: "from-yellow-500 to-orange-500",
      bgImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80"
    },
    {
      number: "08",
      title: "Monitor",
      description: "Track performance metrics and error logging",
      content: "Continuous monitoring tracks application performance, infrastructure health, and user experience. Real-time dashboards visualize metrics, automated alerts notify teams of anomalies, and logs are aggregated for troubleshooting. Insights drive continuous improvement.",
      icon: Activity,
      color: "from-pink-500 to-purple-500",
      bgImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80"
    }
  ];

  return (
    <section className="py-5 md:py-8 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-20">
          <div className="inline-block mb-4 px-4 py-1.5 bg-white border border-gray-200" style={{ letterSpacing: '0.1em' }}>
            <span className="text-xs font-semibold text-gray-900 uppercase">The Process</span>
          </div>

          <h2 className="text-5xl md:text-6xl lg:text-7xl font-light text-gray-900 mb-6 leading-none">
            How DevOps Works
          </h2>
          
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            A continuous cycle of integration and deployment (CI/CD) that repeats infinitely
          </p>
        </motion.div>

        <div className="space-y-0">
          {steps.map((step, index) => {
            const isHovered = hoveredStep === index;
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.7 }}
                onMouseEnter={() => setHoveredStep(index)}
                onMouseLeave={() => setHoveredStep(null)}
                className="relative"
              >
                <div className={`grid lg:grid-cols-12 gap-0 bg-white ${isHovered ? 'shadow-2xl' : ''} transition-shadow duration-500`}>
                  
                  <div className={`lg:col-span-5 relative overflow-hidden ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                    <div className="relative h-80 lg:h-full min-h-[400px]">
                      <motion.div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: `url(${step.bgImage})` }}
                        animate={{ scale: isHovered ? 1.1 : 1 }}
                        transition={{ duration: 0.8 }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-br from-black/60 to-black/80" />
                      
                      <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-between">
                        <div>
                          <motion.div
                            animate={{ opacity: isHovered ? 0.3 : 0.15 }}
                            className="text-9xl font-light text-white leading-none mb-4"
                          >
                            {step.number}
                          </motion.div>
                        </div>

                        <div>
                          <motion.div
                            animate={{ rotate: isHovered ? 360 : 0, scale: isHovered ? 1.2 : 1 }}
                            transition={{ duration: 0.8 }}
                            className={`w-16 h-16 bg-gradient-to-br ${step.color} flex items-center justify-center mb-4`}
                          >
                            <step.icon className="w-8 h-8 text-white" strokeWidth={1.5} />
                          </motion.div>
                          <h3 className="text-3xl md:text-4xl font-light text-white mb-2">
                            {step.title}
                          </h3>
                          <motion.div
                            className={`h-1 bg-gradient-to-r ${step.color}`}
                            animate={{ width: isHovered ? '80px' : '40px' }}
                            transition={{ duration: 0.5 }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className={`lg:col-span-7 p-8 md:p-12 lg:p-16 flex flex-col justify-center ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                    <p className="text-base md:text-lg text-gray-600 mb-6 leading-relaxed">
                      {step.description}
                    </p>

                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ 
                        height: isHovered ? 'auto' : 0,
                        opacity: isHovered ? 1 : 0
                      }}
                      transition={{ duration: 0.4 }}
                      className="overflow-hidden"
                    >
                      <p className="text-sm md:text-base text-gray-600 leading-relaxed mb-6">
                        {step.content}
                      </p>
                    </motion.div>

                    <motion.div
                      animate={{ x: isHovered ? 8 : 0 }}
                      className="inline-flex items-center gap-2 text-sm md:text-base font-medium text-gray-900"
                    >
                      <span>Learn More</span>
                      <ArrowUpRight className="w-5 h-5" strokeWidth={2} />
                    </motion.div>
                  </div>
                </div>

                <motion.div
                  className={`h-0.5 bg-gradient-to-r ${step.color}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: isHovered ? 1 : 0 }}
                  transition={{ duration: 0.6 }}
                  style={{ transformOrigin: isEven ? 'left' : 'right' }}
                />
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="inline-block p-8 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20">
            <div className="flex items-center gap-4 justify-center mb-4">
              <Rocket className="w-8 h-8 text-blue-600" strokeWidth={1.5} />
              <h4 className="text-2xl font-light text-gray-900">Continuous Integration & Deployment</h4>
            </div>
            <p className="text-base text-gray-600 max-w-2xl">
              This cycle repeats automatically for rapid, reliable releases
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Key Tools - Floating Grid
const ToolsSection = () => {
  const [hoveredTool, setHoveredTool] = useState(null);

  const tools = [
    { name: "Git", description: "Version Control & Collaboration", color: "from-orange-500 to-red-500", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
    { name: "Docker", description: "Containerization Platform", color: "from-blue-500 to-cyan-500", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
    { name: "Jenkins", description: "CI/CD Automation Server", color: "from-red-500 to-orange-500", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jenkins/jenkins-original.svg" },
    { name: "Kubernetes", description: "Container Orchestration", color: "from-blue-600 to-blue-400", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg" },
    { name: "Terraform", description: "Infrastructure as Code", color: "from-purple-600 to-purple-400", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/terraform/terraform-original.svg" },
    { name: "Prometheus", description: "Monitoring & Alerting", color: "from-orange-500 to-red-500", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prometheus/prometheus-original.svg" },
    { name: "Grafana", description: "Analytics & Visualization", color: "from-orange-400 to-yellow-500", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/grafana/grafana-original.svg" },
    { name: "GitHub Actions", description: "Workflow Automation", color: "from-gray-700 to-gray-900", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" }
  ];

  return (
    <section className="py-8 md:py-8 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-20">
          <div className="inline-block mb-4 px-4 py-1.5 bg-white border border-gray-200" style={{ letterSpacing: '0.1em' }}>
            <span className="text-xs font-semibold text-gray-900 uppercase">Technology Stack</span>
          </div>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-light text-gray-900 mb-6">Key DevOps Tools</h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">Industry-leading tools for modern DevOps workflows</p>
        </motion.div>

        <div className="relative">
          {tools.map((tool, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              onMouseEnter={() => setHoveredTool(index)}
              onMouseLeave={() => setHoveredTool(null)}
              className={`mb-6 ${index % 2 === 0 ? 'lg:mr-20' : 'lg:ml-20'}`}
            >
              <motion.div
                animate={{ y: hoveredTool === index ? -8 : 0 }}
                transition={{ duration: 0.3 }}
                className={`relative bg-white border border-gray-200 overflow-hidden ${hoveredTool === index ? 'shadow-2xl' : 'shadow-md'} transition-shadow duration-500`}
              >
                <div className="grid md:grid-cols-3">
                  
                  <div className={`relative h-48 md:h-auto overflow-hidden ${index % 2 === 0 ? '' : 'md:order-2'}`}>
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-br ${tool.color}`}
                      animate={{ opacity: hoveredTool === index ? 1 : 0.9 }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.img
                        src={tool.logo}
                        alt={tool.name}
                        className="w-24 h-24 md:w-32 md:h-32 filter brightness-0 invert"
                        animate={{ 
                          scale: hoveredTool === index ? 1.2 : 1,
                          rotate: hoveredTool === index ? 5 : 0
                        }}
                        transition={{ duration: 0.5 }}
                      />
                    </div>
                  </div>

                  <div className={`md:col-span-2 p-8 md:p-12 flex flex-col justify-center ${index % 2 === 0 ? '' : 'md:order-1'}`}>
                    <motion.div
                      animate={{ x: hoveredTool === index ? 8 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <h3 className="text-3xl md:text-4xl font-light text-gray-900 mb-3">
                        {tool.name}
                      </h3>
                      <p className="text-base md:text-lg text-gray-600 mb-6">
                        {tool.description}
                      </p>
                      <motion.div
                        className={`h-1 bg-gradient-to-r ${tool.color}`}
                        animate={{ width: hoveredTool === index ? '100px' : '50px' }}
                        transition={{ duration: 0.5 }}
                      />
                    </motion.div>
                  </div>
                </div>

                <motion.div
                  className={`h-0.5 bg-gradient-to-r ${tool.color}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: hoveredTool === index ? 1 : 0 }}
                  transition={{ duration: 0.6 }}
                  style={{ transformOrigin: index % 2 === 0 ? 'left' : 'right' }}
                />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Benefits Section - Wave Layout
const BenefitsSection = () => {
  const [hoveredBenefit, setHoveredBenefit] = useState(null);

  const benefits = [
    { 
      icon: Zap, 
      title: "Faster Development", 
      description: "Automated pipelines reduce deployment time from hours to minutes, enabling multiple daily releases",
      details: "CI/CD automation eliminates manual processes, allowing teams to deploy code changes rapidly and reliably. Automated testing catches issues early, reducing the feedback loop and accelerating time-to-market.",
      gradient: "from-yellow-500 to-orange-500",
      bgImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80"
    },
    { 
      icon: Shield, 
      title: "Fewer Errors", 
      description: "Comprehensive automated testing catches bugs before production, improving code quality",
      details: "Automated testing frameworks run thousands of tests in minutes, catching regressions and edge cases that manual testing might miss. Static code analysis and security scanning identify vulnerabilities early in the development cycle.",
      gradient: "from-blue-500 to-cyan-500",
      bgImage: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80"
    },
    { 
      icon: Users, 
      title: "Better Collaboration", 
      description: "Breaking down silos between development and operations creates unified teams",
      details: "Shared tools, processes, and goals align Dev and Ops teams toward common objectives. Collaborative culture reduces finger-pointing and improves problem-solving through collective ownership.",
      gradient: "from-purple-500 to-pink-500",
      bgImage: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80"
    },
    { 
      icon: Clock, 
      title: "Faster Bug Fixes", 
      description: "Real-time monitoring detects issues immediately, enabling rapid response",
      details: "Automated monitoring and alerting systems detect anomalies in real-time, triggering immediate notifications. Detailed logs and metrics help teams quickly identify root causes and implement fixes.",
      gradient: "from-green-500 to-emerald-500",
      bgImage: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80"
    },
    { 
      icon: TrendingUp, 
      title: "Scalable Systems", 
      description: "Cloud-native architectures and containers handle growth automatically",
      details: "Auto-scaling capabilities adjust resources based on demand, ensuring optimal performance during traffic spikes. Container orchestration platforms like Kubernetes manage complex microservices architectures efficiently.",
      gradient: "from-indigo-500 to-blue-500",
      bgImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80"
    }
  ];

  return (
    <section className="py-5 md:py-8 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-20">
          <div className="inline-block mb-4 px-4 py-1.5 bg-white border border-gray-200" style={{ letterSpacing: '0.1em' }}>
            <span className="text-xs font-semibold text-gray-900 uppercase">Why DevOps</span>
          </div>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-light text-gray-900 mb-6">Why DevOps is Useful</h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">Transform your development process with proven benefits</p>
        </motion.div>

        <div className="space-y-0">
          {benefits.map((benefit, index) => {
            const isHovered = hoveredBenefit === index;
            const isOdd = index % 2 !== 0;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                onMouseEnter={() => setHoveredBenefit(index)}
                onMouseLeave={() => setHoveredBenefit(null)}
                className="relative"
              >
                <div className={`grid lg:grid-cols-5 bg-white ${isHovered ? 'shadow-2xl' : ''} transition-shadow duration-500`}>
                  
                  <div className={`lg:col-span-2 relative overflow-hidden ${isOdd ? 'lg:order-2' : ''}`}>
                    <div className="relative h-64 lg:h-full min-h-[300px]">
                      <motion.div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: `url(${benefit.bgImage})` }}
                        animate={{ scale: isHovered ? 1.1 : 1 }}
                        transition={{ duration: 0.8 }}
                      />
                      <motion.div 
                        className={`absolute inset-0 bg-gradient-to-br ${benefit.gradient}`}
                        animate={{ opacity: isHovered ? 0.9 : 0.8 }}
                      />
                      
                      <div className="absolute inset-0 flex items-center justify-center">
                        <motion.div
                          animate={{ 
                            scale: isHovered ? 1.2 : 1,
                            rotate: isHovered ? 360 : 0
                          }}
                          transition={{ duration: 0.8 }}
                          className="w-24 h-24 bg-white/20 backdrop-blur-sm flex items-center justify-center"
                        >
                          <benefit.icon className="w-12 h-12 text-white" strokeWidth={1.5} />
                        </motion.div>
                      </div>
                    </div>
                  </div>

                  <div className={`lg:col-span-3 p-8 md:p-12 flex flex-col justify-center ${isOdd ? 'lg:order-1' : ''}`}>
                    <motion.h3
                      animate={{ x: isHovered ? (isOdd ? -8 : 8) : 0 }}
                      className="text-3xl md:text-4xl font-light text-gray-900 mb-4"
                    >
                      {benefit.title}
                    </motion.h3>

                    <p className="text-base md:text-lg text-gray-600 mb-6 leading-relaxed">
                      {benefit.description}
                    </p>

                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ 
                        height: isHovered ? 'auto' : 0,
                        opacity: isHovered ? 1 : 0
                      }}
                      transition={{ duration: 0.4 }}
                      className="overflow-hidden mb-6"
                    >
                      <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                        {benefit.details}
                      </p>
                    </motion.div>

                    <motion.div
                      className={`h-1 bg-gradient-to-r ${benefit.gradient}`}
                      animate={{ width: isHovered ? '120px' : '60px' }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                </div>

                <motion.div
                  className={`h-0.5 bg-gradient-to-r ${benefit.gradient}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: isHovered ? 1 : 0 }}
                  transition={{ duration: 0.6 }}
                  style={{ transformOrigin: isOdd ? 'right' : 'left' }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// Projects Section - Flowing Layout
const ProjectsSection = () => {
  const [activeProject, setActiveProject] = useState(null);

  const projects = [
    {
      title: "CI/CD Pipeline for Node.js",
      description: "Build automated testing and deployment workflow using GitHub Actions for rapid delivery",
      details: "This project teaches you to create a complete CI/CD pipeline from scratch. You'll set up automated builds, run test suites, perform code quality checks, and deploy to production automatically on every commit to the main branch.",
      icon: Code,
      gradient: "from-blue-500 to-cyan-500",
      bgImage: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=1200&q=80",
      steps: ["Create Node.js application with Express", "Initialize Git repository and push to GitHub", "Configure GitHub Actions workflow file", "Implement automated testing with Jest", "Setup staging and production deployments", "Configure environment variables and secrets"],
      skills: ["CI/CD Fundamentals", "GitHub Actions", "Automated Testing", "Deployment Strategies"],
      difficulty: "Beginner",
      duration: "2-3 hours"
    },
    {
      title: "Dockerize Web Application",
      description: "Package applications in containers for consistent environments across development and production",
      details: "Learn containerization by creating Docker images for web applications. This hands-on project covers writing efficient Dockerfiles, multi-stage builds, image optimization, and running containers locally before pushing to production.",
      icon: Boxes,
      gradient: "from-purple-500 to-pink-500",
      bgImage: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=1200&q=80",
      steps: ["Build a Python Flask or Node.js web app", "Write optimized Dockerfile with multi-stage builds", "Create Docker image and test locally", "Setup docker-compose for local development", "Push image to Docker Hub or private registry", "Document container usage and commands"],
      skills: ["Docker Fundamentals", "Container Optimization", "Image Management", "Registry Operations"],
      difficulty: "Beginner",
      duration: "3-4 hours"
    },
    {
      title: "Deploy with Docker + Nginx",
      description: "Production-ready deployment with reverse proxy, SSL certificates, and load balancing",
      details: "Take your containerized application to production by adding Nginx as a reverse proxy. Learn to configure SSL/TLS certificates, implement load balancing, and deploy to cloud platforms like AWS or DigitalOcean.",
      icon: Server,
      gradient: "from-orange-500 to-red-500",
      bgImage: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&q=80",
      steps: ["Containerize application with Docker", "Configure Nginx reverse proxy", "Setup SSL certificates with Let's Encrypt", "Create docker-compose for multi-container setup", "Deploy to cloud VPS (AWS EC2/DigitalOcean)", "Configure domain and DNS settings"],
      skills: ["Reverse Proxy Configuration", "SSL/TLS Setup", "Cloud Deployment", "DNS Management"],
      difficulty: "Intermediate",
      duration: "4-6 hours"
    },
    {
      title: "Kubernetes Cluster Setup",
      description: "Orchestrate containers with automatic scaling, self-healing, and load balancing capabilities",
      details: "Master container orchestration by deploying applications to Kubernetes. Learn to create deployments, services, and ingress controllers while implementing auto-scaling and monitoring for production-grade systems.",
      icon: Layers,
      gradient: "from-green-500 to-emerald-500",
      bgImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&q=80",
      steps: ["Setup local Kubernetes with Minikube or Kind", "Deploy containerized applications", "Create Kubernetes Services for networking", "Configure Horizontal Pod Autoscaling", "Implement health checks and readiness probes", "Test failover and self-healing capabilities"],
      skills: ["Kubernetes Basics", "Pod Management", "Service Discovery", "Auto-scaling Configuration"],
      difficulty: "Intermediate",
      duration: "6-8 hours"
    },
    {
      title: "Complete Monitoring Stack",
      description: "Implement comprehensive observability with Prometheus, Grafana, and centralized logging",
      details: "Build a production-grade monitoring solution that tracks application metrics, infrastructure health, and logs. Create custom dashboards, set up intelligent alerting, and implement distributed tracing for microservices.",
      icon: Activity,
      gradient: "from-indigo-500 to-blue-500",
      bgImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80",
      steps: ["Deploy application to monitor", "Install and configure Prometheus", "Setup Grafana with pre-built dashboards", "Implement custom metrics collection", "Configure alerting rules and notifications", "Add log aggregation with ELK or Loki"],
      skills: ["Metrics Collection", "Dashboard Creation", "Alert Management", "Log Aggregation"],
      difficulty: "Advanced",
      duration: "8-10 hours"
    }
  ];

  return (
    <section className="py-5 md:py-8 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-20">
          <div className="inline-block mb-4 px-4 py-1.5 bg-white border border-gray-200" style={{ letterSpacing: '0.1em' }}>
            <span className="text-xs font-semibold text-gray-900 uppercase">Learning Path</span>
          </div>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-light text-gray-900 mb-6">DevOps Projects</h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">Hands-on projects to master DevOps practices from beginner to advanced</p>
        </motion.div>

        <div className="space-y-0">
          {projects.map((project, index) => {
            const isActive = activeProject === index;
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.7 }}
                onMouseEnter={() => setActiveProject(index)}
                onMouseLeave={() => setActiveProject(null)}
                className="relative"
              >
                <div className={`grid lg:grid-cols-12 bg-white ${isActive ? 'shadow-2xl' : ''} transition-shadow duration-500`}>
                  
                  <div className={`lg:col-span-5 relative overflow-hidden ${isEven ? '' : 'lg:order-2'}`}>
                    <div className="relative h-96 lg:h-full min-h-[500px]">
                      <motion.div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: `url(${project.bgImage})` }}
                        animate={{ scale: isActive ? 1.1 : 1 }}
                        transition={{ duration: 0.8 }}
                      />
                      <motion.div 
                        className={`absolute inset-0 bg-gradient-to-br ${project.gradient}`}
                        animate={{ opacity: isActive ? 0.85 : 0.75 }}
                      />
                      
                      <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-between">
                        <div>
                          <motion.div
                            animate={{ 
                              scale: isActive ? 1.15 : 1,
                              rotate: isActive ? 5 : 0
                            }}
                            transition={{ duration: 0.5 }}
                            className="w-20 h-20 bg-white/20 backdrop-blur-md flex items-center justify-center mb-6"
                          >
                            <project.icon className="w-10 h-10 text-white" strokeWidth={1.5} />
                          </motion.div>

                          <div className="flex gap-3 mb-4">
                            <span className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-xs font-medium uppercase tracking-wider">
                              {project.difficulty}
                            </span>
                            <span className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-xs font-medium uppercase tracking-wider">
                              {project.duration}
                            </span>
                          </div>
                        </div>

                        <div>
                          <h3 className="text-3xl md:text-4xl font-light text-white mb-4 leading-tight">
                            {project.title}
                          </h3>
                          <motion.div
                            className="h-1 bg-white/50"
                            animate={{ width: isActive ? '120px' : '60px' }}
                            transition={{ duration: 0.5 }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className={`lg:col-span-7 p-8 md:p-12 lg:p-16 flex flex-col justify-center ${isEven ? '' : 'lg:order-1'}`}>
                    
                    <p className="text-base md:text-lg text-gray-600 mb-6 leading-relaxed">
                      {project.description}
                    </p>

                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ 
                        height: isActive ? 'auto' : 0,
                        opacity: isActive ? 1 : 0
                      }}
                      transition={{ duration: 0.4 }}
                      className="overflow-hidden"
                    >
                      <p className="text-sm md:text-base text-gray-600 leading-relaxed mb-6">
                        {project.details}
                      </p>

                      <h4 className="text-lg font-medium text-gray-900 mb-4">Implementation Steps</h4>
                      <div className="space-y-3 mb-6">
                        {project.steps.map((step, sIndex) => (
                          <motion.div
                            key={sIndex}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: sIndex * 0.05 }}
                            className="flex items-start gap-3"
                          >
                            <div className={`w-6 h-6 bg-gradient-to-br ${project.gradient} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                              <span className="text-xs text-white font-bold">{sIndex + 1}</span>
                            </div>
                            <p className="text-sm text-gray-700">{step}</p>
                          </motion.div>
                        ))}
                      </div>

                      <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-3">What You'll Learn</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.skills.map((skill, index) => (
                          <span key={index} className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-medium">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </motion.div>

                    <motion.div
                      className={`h-1 bg-gradient-to-r ${project.gradient} mt-6`}
                      animate={{ width: isActive ? '100px' : '50px' }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                </div>

                <motion.div
                  className={`h-0.5 bg-gradient-to-r ${project.gradient}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: isActive ? 1 : 0 }}
                  transition={{ duration: 0.6 }}
                  style={{ transformOrigin: isEven ? 'left' : 'right' }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const DevOpsServ = () => {
  return (
    <div className="min-h-screen bg-gray-50 overflow-x-hidden">
      <TopBar />
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <HowItWorksSection />
      <ToolsSection />
      <BenefitsSection />
      <ProjectsSection />
      <Footer />
    </div>
  );
};

export default DevOpsServ;