import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Code, Smartphone, TrendingUp, Cloud, Server, Database, Cpu, Globe, Boxes, Menu, X, PanelLeftDashedIcon, PanelLeftRightDashed } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const services = [
    { name: 'ERP Tools', path: '/erp-services', icon: Database },
    { name: 'Digital Marketing', path: '/dm-services', icon: TrendingUp },
    { name: 'IoT Services', path: '/iot-services', icon: Cpu },
    { name: 'Web Development', path: '/web-services', icon: Globe },
    { name: 'App Development', path: '/app-services', icon: Smartphone },
    { name: 'UI/UX Design', path: '/uiux-services', icon: PanelLeftRightDashed },
    { name: 'AWS Services', path: '/awsCloud-services', icon: Server },
    { name: 'Docker', path: '/docker-services', icon: Boxes },
    { name: 'DevOps', path: '/devOps-services', icon: Code }
  ];

  return (
    <nav className={`fixed mt-8 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-gray-50 shadow-lg' : 'bg-gray-50 shadow-md'}`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <motion.div 
            onClick={() => navigate('/')} 
            className="cursor-pointer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <img 
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSku5hlURhrqPKulzgxfSVHRRVXtKYXpcA7cA&s" 
              alt="Logo" 
              className="h-12" 
            />
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {/* Home */}
            <Link 
              to="/" 
              className={`text-[15px] font-medium relative pb-1 transition-colors ${
                location.pathname === '/' 
                  ? 'text-gray-900' 
                  : 'text-gray-700 hover:text-gray-900'
              }`}
            >
              Home
              {location.pathname === '/' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gray-900"></span>
              )}
            </Link>
            
            {/* Services Dropdown */}
            <div 
              className="relative group" 
              onMouseEnter={() => setIsServicesOpen(true)} 
              onMouseLeave={() => setIsServicesOpen(false)}
            >
              <button className="text-[15px] font-medium text-gray-700 hover:text-gray-900 flex items-center gap-1 transition-colors">
                Services 
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isServicesOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Dropdown Menu */}
              <AnimatePresence>
                {isServicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 mt-2 w-72 bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden"
                    style={{ maxHeight: '400px', overflowY: 'auto', scrollbarWidth: 'none' }}
                  >
                    <div className="py-2">
                      {services.map((service, i) => (
                        <Link 
                          key={i} 
                          to={service.path} 
                          className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-0"
                        >
                          <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center group-hover:bg-gray-900 transition-colors duration-300">
                            <service.icon className="w-5 h-5 text-gray-900 group-hover:text-white transition-colors duration-300" />
                          </div>
                          <span className="text-sm font-medium text-gray-700">{service.name}</span>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* About */}
            <Link 
              to="/about" 
              className={`text-[15px] font-medium relative pb-1 transition-colors ${
                location.pathname === '/about' 
                  ? 'text-gray-900' 
                  : 'text-gray-700 hover:text-gray-900'
              }`}
            >
              About
              {location.pathname === '/about' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gray-900"></span>
              )}
            </Link>

            {/* Contact */}
            <Link 
              to="/contact" 
              className={`text-[15px] font-medium relative pb-1 transition-colors ${
                location.pathname === '/contact' 
                  ? 'text-gray-900' 
                  : 'text-gray-700 hover:text-gray-900'
              }`}
            >
              Contact
              {location.pathname === '/contact' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gray-900"></span>
              )}
            </Link>
          </div>

          {/* Desktop Get Started Button */}
          <motion.button 
            onClick={() => navigate('/contact')} 
            className="hidden lg:block px-6 py-2.5 bg-gray-900 text-white text-sm font-semibold rounded-lg hover:bg-gray-800 transition-colors shadow-sm"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            Get Started
          </motion.button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white border-t border-gray-200"
          >
            <div className="px-4 py-4 space-y-2">
              {/* Mobile Home */}
              <Link
                to="/"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block px-4 py-3 rounded-lg font-medium transition-colors ${
                  location.pathname === '/'
                    ? 'bg-gray-900 text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                Home
              </Link>

              {/* Mobile Services Dropdown */}
              <div>
                <button
                  onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                  className="w-full flex items-center justify-between px-4 py-3 text-gray-700 font-medium hover:bg-gray-100 rounded-lg transition-colors"
                >
                  Services
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      mobileServicesOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                
                <AnimatePresence>
                  {mobileServicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="mt-2 ml-4 space-y-1"
                    >
                      {services.map((service, i) => (
                        <Link
                          key={i}
                          to={service.path}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                          <service.icon className="w-4 h-4" />
                          {service.name}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Mobile About */}
              <Link
                to="/about"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block px-4 py-3 rounded-lg font-medium transition-colors ${
                  location.pathname === '/about'
                    ? 'bg-gray-900 text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                About
              </Link>

              {/* Mobile Contact */}
              <Link
                to="/contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block px-4 py-3 rounded-lg font-medium transition-colors ${
                  location.pathname === '/contact'
                    ? 'bg-gray-900 text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                Contact
              </Link>

              {/* Mobile Get Started Button */}
              <button 
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  navigate('/contact');
                }} 
                className="w-full mt-4 px-6 py-3 bg-gray-900 text-white text-sm font-semibold rounded-lg hover:bg-gray-800 transition-colors shadow-sm"
              >
                Get Started
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      <style>{`
        div::-webkit-scrollbar { 
          display: none; 
        }
      `}</style>
    </nav>
  );
};

export default Navbar;