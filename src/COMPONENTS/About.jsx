import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import { motion, AnimatePresence } from 'framer-motion';
import { Footer } from './FeaturesSection';
import {
  ChevronDown, Code, Smartphone, TrendingUp, Cloud, Server, Database, Cpu, Globe, Boxes,
  Shield, Zap, Users, Award, Star, ArrowRight, Linkedin, Twitter, Facebook, Instagram,
  Mail, Phone, MapPin, ChevronLeft, ChevronRight, CheckCircle, Target, Clock, ThumbsUp,
  Lightbulb, Menu, X, ExternalLink, Sparkles, Rocket, Heart, Briefcase, Layout, BarChart3,
  Lock, Layers, GitBranch, Monitor, Wifi, Settings, Brain, Activity, ShieldCheck
} from 'lucide-react';

/* ─────────────────────────── TOP BAR ─────────────────────────── */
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
              className="flex gap-8 sm:gap-12 whitespace-nowrap"
            >
              {[...offers, ...offers, ...offers].map((offer, i) => (
                <span key={i} onClick={() => navigate(offer.route)}
                  onMouseEnter={() => { setIsPaused(true); setHoveredIndex(i); }}
                  onMouseLeave={() => { setIsPaused(false); setHoveredIndex(null); }}
                  className={`text-xs font-medium tracking-wide transition-all duration-300 cursor-pointer ${
                    hoveredIndex === i ? 'text-yellow-300 scale-105' : hoveredIndex !== null ? 'opacity-50' : ''
                  }`}>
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

/* ─────────────────────────── FADE-UP HELPER ─────────────────────────── */
const FadeUp = ({ children, delay = 0, className = '' }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-80px' }}
    transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

/* ─────────────────────────── FADE-IN HELPER ─────────────────────────── */
const FadeIn = ({ children, delay = 0, className = '' }) => (
  <motion.div
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true, margin: '-80px' }}
    transition={{ duration: 0.75, delay }}
    className={className}
  >
    {children}
  </motion.div>
);

/* ─────────────────────────── DATA ─────────────────────────── */
const services = [
  { name: 'ERP Tools',        path: '/erp-services',        icon: Database,   desc: 'Streamline operations with powerful ERP solutions tailored for your business.' },
  { name: 'Digital Marketing',path: '/dm-services',         icon: TrendingUp, desc: 'Drive growth with data-driven digital marketing strategies.' },
  { name: 'IoT Services',     path: '/iot-services',        icon: Cpu,        desc: 'Connect and automate with cutting-edge IoT implementations.' },
  { name: 'Web Development',  path: '/web-services',        icon: Globe,      desc: 'Build stunning, high-performance websites and web applications.' },
  { name: 'App Development',  path: '/app-services',        icon: Smartphone, desc: 'Craft intuitive mobile apps for iOS and Android platforms.' },
  { name: 'Cloud Services',   path: '/awsCloud-services',   icon: Cloud,      desc: 'Scale effortlessly with managed cloud infrastructure.' },
  { name: 'AWS Services',     path: '/awsCloud-services',   icon: Server,     desc: 'Leverage AWS power for resilient, scalable solutions.' },
  { name: 'Docker',           path: '/docker-services',     icon: Boxes,      desc: 'Containerize and deploy applications with precision.' },
  { name: 'DevOps',           path: '/devOps-services',     icon: Code,       desc: 'Accelerate delivery with modern DevOps pipelines.' }
];

const stats = [
  { value: '10+',  label: 'Years Experience',      icon: Clock    },
  { value: '10K+', label: 'Students Trained',       icon: Users    },
  { value: '100+', label: 'Webinars Hosted',        icon: Activity },
  { value: '3+',   label: 'Locations Across India', icon: MapPin   },
];

const locations = [
  { city: 'Vellore',   state: 'Tamil Nadu',     img: 'data:image/jpeg;base64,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' },
  { city: 'Tirupati',  state: 'Andhra Pradesh', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8xOS_yGcYa3-dSSJTPVHjCTU-cQrAr4Er5Q&s' },
  { city: 'Chennai',   state: 'Tamil Nadu',     img: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxMSEhUTExMVFRUXFRUXFRYVFxcWGBcVFRYXFhUVFRUYHSggGB0lGxYVITIhJSkrLi4uGCAzODMtNygtLisBCgoKDg0OGhAQGi0lHSUwLS8tLS0tLy0tLTAtLS8tNS0vLS0rMC0vLS0tLS0tLS0tLS01LS0tLS0tLy0tLSstLf/AABEIAPsAyQMBIgACEQEDEQH/xAAcAAABBQEBAQAAAAAAAAAAAAAEAQIDBQYHAAj/xABMEAACAQIEAwUEBQgHBgUFAAABAhEAAwQSITEFE0EGIlFhcSMygZEUQlKhsRUzYnLB0dLwBxZTgpKTskNUc6Kz8VWjwtPhFyQ0dJT/xAAaAQACAwEBAAAAAAAAAAAAAAABAgADBAUG/8QALxEAAgICAQMBBgYCAwAAAAAAAAECEQMhEgQxQVETImFxsfAygZGhweEF8RQjM//aAAwDAQACEQMRAD8A2t+WbIumnff7I6Kv6Z+4andQzmw4AgCABoKnsJl0H8nqT50Sw0rop7MjRSXcPUeUrReIkHSozdB0NWJiURq1FWIb1oO4vhTVeKLRLLA24O9QXhlqHnmnNiKCQbGi6a9zKYRO1RNTC2Em5FPXEUDnpympRLLO3iKMtYg1Rq1FWbsUjiMmX1m/R1q5I2qmsOCKJtXtxNUyiOmWyNJini346UDYuz5HxolL0jzFUuLHTJ2QU+1A61WDFmdaY+Ok0ODZOSDMffI0EetC4W9HSk54bTx6061g/wD4NNSSpgu2Yb+ltXyNdZmUW8jYQ28ub6TcBtm0VyFnkSYBOhM9K5q/FGSzftMrtduKO/dKOqWcotLyiB3LmdCM4JWC2gNdT/pH4Hz7TXbwK28OtxldGJMnu2yuncAz52aNDbG4Fcz4XhSqLfxA9z/7PlZjF+7luXEHMYELOgn3RuDDADM1stMrxa693LYs25REDKFWXKsqvmMTusGOgHrVb9CveA/xp/FWs4peGHLraREClFxABuNN2yCMqcyCtostwLqxOuwhRnfoi+Cff/FSN0E+oxZBp1u3U121Gu1DNdiujdmc9dwy1XXsKAfCinvmajvHNTqxWAcidqgewRR15Y1FV73j1qxCsimkJrzNSLc+/wD7/sphRyNXmapVINNDRuKhCLQ0lSXFHSoiKlkJFNEWxQgNSrcoEQdbNF2WI86rbRopLkUrQ6LbD3fGnXLkHfSq23iK9dvCq+OxrJMRiqhS5ND32pqPTcRGyzS4as8Ljio8RVCMTRmExFVTjoeMiw47grWLtm1cDZCQysphkuCctxT0ZScw8wK4325wHIbH20GJvI9y3clkYJbNm3nZkfNLBZGZwJAUDrNdmwi7eFZX+l3g9q5hDeZ+VctTluAGSrAlrcjYHKDPSPOss412L4s5dh8FhcThQ2S81+LVlnxVxwLJuAu+IJ1DKQGW2JElCcojWh+g4D7Z+Z/fWnxnaTnYOytrGhFCYeyuHFpVcNbT2pvX32CiWW5tL7CGrIxgvs4v/Ms/wVU2MfTl+/pFVt99KMuJpQbpXRRmYGbtPFyoLiQamtxVog0MRUd/DyJFEvajXpSWwKFkKl7BFReHr/6WrQclTrVfisIMwjbvH8B+2jyJxBEanOac2FPSoXQimFFzUjGo5NNmoCyYCvCoqclElhNt4qQvQ4NJmoDWEG5TuZNClqTPUJYQz03PQPEsQUs3HBUFUYgtJExpIGp1jSp7NwMoYEEEAgiQCCJBAPShauiVqw221G4dtarbZolLkUJIKZo8Hio2rl3aPh+OvteXGXL9zBtnvcmyiB2ZLot2EkyLYaQwWTAEkZq21vExUqY0g71mnhsujOjkGC4Fin5wt4JcHkR3slpZ7j2kFv6Muce0J5d5jAGZpJMQKyP9b8V/aL/kYf8A9uvovinECtm462+bcVGNtcqsSx0yidgTEkEaA185flDC/wBgn/N/DWaUHF0WxlZ9MpfqTKDVdng0TZuVuaM9jMXhuooMKQaulg025hhUUgNANs1MLUVMlinslBsKQKwAEmBtJOgidZNV35QstdKh/q7nRSZBMN6Dfaie0FxUw90tsVK7EyW0AgA7k+FYMYtwJCsEKlB3VLKp1kKO8ummhJ16VXKTTHSs3otePn+NR3sMppvZhVfC2yjAxnB1BM52OpHWCD8aKuWiKtjKxGqKy/gCuvSgLlur03DsaCxVsVYn6lbRXAU1qfcFQk04gpavK1MpVqEJC9IDTTXhUIDcbwbXbJQXGTqSu5UAyJkEeo+Rp3ArQS0LfMa4UZkZmJJDKYy6kmAIiTtB61Pf9xv1T+FYx+LnC42829tn9oo6Ts48xr6j4RlzZY4pxk/Ojf0nSz6mE4w7xV16m+mlFyhrV8MoZSCpEgjYg9RTga09zC7TphK3KlR6EU1KpqBsre1XGRZtsBmDobLqykr3y5KJmysNeWQQdwwB0NYb6Zb/APD/APyr/wDFXTb1hLmTOJ5dxbi+TrOU/Carv6t4Xwuf597+OsuTDKTtMujkSRpbiU1dKNe3UZs1bYtHrV6ird+gXsmoluEGhVkui7FwU03BVb9KoXH8RFq29w7IrN6wJA+J0+NK1Qyd6K/tLjy620GkoLjzIiR3RG+0mPMVRMndGs94ny2p9vEc5Rd3zgfAjQq3plj+7UwTpp1MeWnWqbLKrRbdlOILbz230DEMp/SkK33Qf7ta+9ggBM/Cua3MVyFN7X2ZDAeLAjKo16mB4V0jBcRt3kVxsyhgfIiaibsjjqytuWQTpI9arcVbIJBFam5kG/wqpxpXoJq+EyqUTOutDuKtMRaFB3LdX2VNAbU5BUnKpeXRsA3LSZKlURUmcVCAl1e636p/Cqrj3B7d5M+UB8sZusece9Gh+HlV1c2PofwrO4ztHyrjWmtyFywymDqoYHKRB1JG40NU5fZ1WTsy3D1EsElOLpmf4JxW7g2Nq4rFBqV6rP1kn8Nj99b3C4hLih0YMp2I/nQ+Rqrs3bOKshsgYpCm23vDMcoAI1XwkdPlWVuXrmBvHlNKEzlOqnxVv0lmJEHY6TFY1OXSpW+UP3R2nDD/AJN3jXHL+0v7+9nRBUoNZXh/bG05i4jWj4znX5gA/dWit3QwBUgg7EGQfQ1tx58eX8Ds5PUdHn6f/wBYtfT9QkPT+b6/I0ODT5q2jMaaa9NNVqUis5cLmmh7yU7PSJ/IqABeWazXbLEkhMOpAYlbtwtOVbNtpBb1dRp+ifWte5ABNc0biQxXOvZS2U2VcRA5YzkFeoUMykmJ0Jikyz1x9S7DGm5+gA+JvWcgt3gUu3Zl7TJDmJ7hg5TKkZYn51oE4op+yd4I2JAUmD6PbPnn9Yz3a+6xCi2CzJkZiqSATlCSBoJhzHgy0FieE4kWSzWrgUpG2sQBqu40Vdx0FZHJxbSOhHCskVKTSf1D0x1y+ga69lUtuYMHK9wg9AdQBJnoD1rYdi+IFUOHaMySyAGQbR1DKeq6wD5Gsb2Xv57cNEktdObQZbmUFgNyA1tOsd4b1b2b62XS6NAHvImpAKQHYTp3QQ/psJ0p8bqpFWdbeOvkdEGN6U9iCJ/Cqi3dkBoiQDB138xU9u9W7j6HOsffVfCoDbWpHM9KgdD0pkBki4UdDXjhx40LzCKcLxog0LctRUJSpjcmvBhUADvb0PofwrFcd4HeLNeS2XVhb0XvNGRQTl3Oo6VvbhEH0P4VBhm9mn6i/gKryY1PTEnBSjTOb4TE3MHdQtbcB1KlXBSVnSMw6GCD0yir+xicLixkcBSxkZgVLNEDvBtDtv72nxvOK8NtYgAXVmJykGCs7wR+2ub9oMDcwd8zmaw5lSdtR3h4Bpk9JrNOEsS9YkxTyYd43tFhxXsm6SbRzgfVOjj9jfd6VN2Fw1wuzEsqJKlczAF/ArtoJJnYkUf2d4lnXls2YxNs7yv2fhp8D5VpLNrKI67n1/nT4UcfR4nKOWGvgdeX+czZeneOW29X5+JKGpZpFWpMlbzkGiRIqY1EGpwesxcKRUbaVKaguVCDLgBVpMDKTJ9NzXHreLtYVlFlzcuNIZyHRQCAICAjN094npppXV+LWS2HvqNCbVz/AEnT47fGuKYtm5igoikQ2knu6HfMQQQd/TWsvUOmjpdBG0/oSNxjEtiM3NcC3p0yljqWyRlnXeJ0Bou3xK8twvzbmYgSSxO07g6Hc6VNxXh8XmdbWVctpjlUhVL21Jk/3yNfChMupPkKyNtOjq44QcbpCWON30xOtwsHkqCAVVog5V+pIkHLEzruatnZ8WDB79sBVQsoDCO9y1MGRAmZJ018I8NwRlv2jetHKRcIzae7bZ91OhhSNfPwoKzaDugI0LgEeRYaT+2mTfko4Qu4ePJ1pLcIv6o/Co6Kv6CgmauzHsedfcKtXKXMKBzV7mUaJYRdQGhisUvMpM1SgWJXppaSKgDxOh9DUWHPs0/VH4VNlqCwe4voPwoeSeDzVG+og7U9jTIpxCm4jwb3bmHVUuI2YBQFVj1BA0BOvrJnoRb4ZyyhipUkaq24PUefrU6W6lCUiiottES8jUWnRTxSTTDFwakRqYBUq1nLmeJpFbyp1eioAg4qByL07cm7/oauO8MZHxF64yFlRLlxVY6BTcUBf+cajbXrBHY+Jj2F3/hXP9DVwW9jLljmFdCUyMGHQuhIIO2oFZeodSR0+jjeOddzoeNOVrSnIEvJdL5o0XkXGRc5iNU12HePSs9w7Chb1otds925aZxn2UOpY5yMjadAxqkxOKd79sM7N3DozEjQGNCegNFRWac02tG/p8DjGSvua/gLktckue5zG77MOYLlxW5WaWAhB9Yzn8hVTjVBtG8Etq1p7Z9kCqsjhWthlPutDp1OhjxiownELtu9aCOyewbRSYJF9xqux+PjUmA4mBbuYcpNtrWFYkGG/M2yIkEfVGnXxFWOSqjHjxTUk15/g6zfWRptuPSgXq4w5Xk2+vs03/VFBXkFdOErRyJxplcxNNJoi4KHZasKxpavK1IRXhTUKShqkU1BShqFBsnY0PYHcX0pc1Nsnuilr3g3ofy6cqVGZp60wCTNSTXhbpQnnUCJBpNaky17IahKLdafrXPP6yYuxPNFwEZhluWVugEDSWw5GkZSST1Ovgdge3CuyqRaacgJW7lcO5gLymH4tM6RWBZ4ebX5Gp45G3DU4GhqkQGrqKheIn2N3p7K5qP1DrXJ/wAi2sU7Etea3lJXIgRQi3LgVWutJn2YGqiAV16DqmPPsbv/AArn+g1w4Yu4CEDErrCt3gvXug6L8PGsnUNJqzp9HjlOMuD2a3FYLD2wCnIDA+8y/SGNtSM0GGAlc0xFZR7xCggifGDl33iJj4TUmVm95ifXx8Yp7psKxzmpPR1MGCeNPk7s0yYXCXSjLypykSjGy0MeYAqNAaZze6fenrVdi+zgtZ3V2HsrXduLBi1aMd9dzlQ/VGv3UvLI2J9OkeEHSiLWMuqpUOwUggrJggiCGXY+sTVvOLW0ZF0+aElT0dawTzZtf8O3/pFI9M4aSMPZ/wCDa/6a05nrqw7I4c/xMiZKiZKnZqaRVggOUpQlTFa8tuoCiLlV42qKGGJpDhqnIlAeSmWR3RR/0aocLh5QH1/E0L2StA7V4NUrp0qM2jVgo9b1LzagNs14WzUpAthIuU7m1ALdOyUNDWTqti4s9yCNc0bEagnb740oK92Uwrj82PHRiRoZmCSu+u1YmxhIIL4eGgAlO5c0FoMVUMD9XENtHeXopqazjQBKXcQIEnvcxV7tw/7QaCVRRr9cHoa5Xtl5R130bXZ/f5Nm2s8Ja2wZL1yAVJUklSAZK5QQNRImKt0xA8DXP7XG76+7ikYAN+ctlRChPsNA9/wnut4V7iXa3EJ3JtA94tckkKLZh4UqJkyPgfWnWaKRnyYJR2zf4y8ptXADqUcAHSSVMDWuF2roa4AJkTMiI6QfA1s8BjwxF0nEMdmJBZSdMw7gJQ6DQAUdxO5w3FatcW3cj84fZvI0hhcC5h6+e1U5v+zZr6LI8Ldp0/JkVikfcelF4zhNy3JBF22NeZb1WPE+H3jzoXDW+ZcRAYLMqAnoWMSfnWRxadM7ayRlG09CEzpUU6a/yK1x4VhL1otYfLkEl3kaCSWYGNCAT0jyFU3F+EC2nNttnSQDrMSYBkAdYG3UVY8UomSHWY5ul3Ordn1nCYf/APXs/wDTWjzg1PQfdWK4LxHF27FmbVu4nLt8vIxDZOWIzzoCIA+PwopO1ImLlu6vXupnAAEnvLudR8jXQjLS2efyfifzNV+T08B86ibBW/ECqXC9o8NcEriF/vEpuYHvR1o0MGEhgR4gyPnVit+Su16E93BoNjULBVpjIfGhsSTlPSdJ9afsu4O7HNxC3sGnxjfUHodTtsKclzMARsdtI+MGqleHodCW23DtIjUQZ061Y8KsEDIGZ41BJkwehJ18N9daSGTexpQ9CYA1DhPcHx/E0a2HYdDQ2AtsVQATIcj4NH7fuqzkrFpno86WBUj2GG4I+FRssb09iNCZRScsUhaKYt0x8T+JogH5R5UsDxFQlyabLeFElnF+IG4uLOW40LeFvqIyQp0nx2b5bUXx7it7PpKqACQsqCx99t+p138OgADuKYJzde4AuVsS9wd0o2QvIYqyjWOu/SpeK4Vrq3CgDdwBQSglsxmJYNsRtXG1zSvR3HinLC5u7sCXFvavNb0yrAZTBUaDNOvj4ajoZp2JxNs3B7OVMKudjv8AVY5dBrPl4+NQ8Zwb86+3LIVr16LgBZTNxjJIkCR98+GhaWCL2GYahryzHTvQB/hkfA0Gt0ZrlVeO5Dw/G3jcuC0zZu8RmjVYOfXYSPx+VxhOPF0M3tAi++paVWQCo2mdCDuOtZHg11gWZdYWSJmRInX4mrTA8BxD2C1q0z5mVUOYGRFzmQs7grb+dMrekG+FMM4rdR8xFu13oZLtsZe6SEgBQOrSQZjzBBorsuc1+zP9tZ/6gmqPCTkW30yXdPPcffbWrfghIJYEg9xgRoQwLag9DImqJPdnaxQqFepr8DZy4bGozKzAMksojNyrYCvkLHVvHvd7aIJmu4SMBdHkdNdIOnva9PuobCA3MHjZOZnKkkqBJIsAkldW1Blt9x0qrbjl4c7C5beQKASA06gEkEt4k9K1ykuNnFw4ZSy8V4f0L3gnaLJZtobVwhURZQ2291Qvu5wenh1qyPHcMx76Mp8blpt/1iI++sAy30Gb6PmthwrXPd7jKrIVg6+9uJOmvhUD8fW2bgi7CXFthleM2bN32kGPcJAH30sZtItnhg5M6b9IweI7uay+0iVnQ6SNxTX7PWCwZMyMo7oR2CjUsJUHUT00rAYrjSrmW4zELk7z21YMH1BWfDrrG+1TLxC2hyZraFSoOVrlrVxKAcvqR5D8ab2vqimXSrw/v9jofDeHtaLZrty4pjKLhBI8825oDjvG1sND2buXo4Vch6+9m0PSDFZhePOjlBcuoRlJUOjmSSMsOpLGF6elWSdoLsQWDqREPazTLR76tHXaPLwpnmtUJDBUvUKwnaDOguJaYzm0JQEwSsat+j50FY7UZMeVZSoFlZiWOcuxiEkEZRuPHyqi4mMNJgJbeDC23OViJ0Nt1GTWdFIGu1StwUiyby3F5gtl+WD7QWjs/jGs+h86r9pI1LBiabv4HWTeZ1DjqsgbHaQCPGs2+Pa2cizAj79as+P4lrdmbckkwdDoMpOkHTYVScVtsl3Pn7usKbjKuwGq7TJJmrsj1RggtmowV97lkXCREGST0BI/ZUP0lJmTqADtGhMGPiaznD+Mmyt2291biG05HtMxBYkqAxkzBGkeB9RLHFpa6CIy6IoymSDAbNl91tCGPSPGkc3qhuC2bhcJImBtI9KxXaLtwcJeu2BhQ3LZe+WhSXVXiAumj/d50BxDiuKZMvP5YLPcAzbroFTNlBUBRooInUmq3DYM3HZixaTo4YScqICGEkmB1MzTvI2KoJBeB7f3rlz8zaCKAWVQxY95VIU5oJ70+cV0zJh/7W3/AJlv99csvcJyyeYgJYGW3Uzodp8zBFN/Jp/3pP8Ay/4aHOXqFwXoE3uNi2EjiZYOVAGQuwLAEB0lmXcbjqPGm3eMkZs2LwxChS3Nw7DRmyrryNZM6SflWXscJuXrwFkK5NzPlBynKos9GA+w/wB3jVhxPs1iLiXCtsM2e0vLVgWGRb+Zj0Am6o3nfSs1O1X8nV5pJ8mrutpdvXsXVuQsleFxIT+y77LmyasmsaxpUOAwpzXB9HRwHEG3iSgUuuaLbC5DAwYidqoOKcKuJfRnQJN5m77IhylMMobvEaSlwfDzovimAuOcOyI1xVLF+WDcAI5OU92c2geCPPxo1314A5q1tfia/L17l0/Dgwk4HEwAVDJd5hCgwQM1swJHjFXPZjA8uzbUo6lHcot0ZXUFtA4zLOkbr4GsE3DrmdGNm5HJAGZGAX2qtHeHd3Jj1rccAxQs4XDLdzA8u2HYlAqNGudiO7161ZipSdmfqpXji18fXX7+TEPgrKupttcBDaLdTJmBgtBkw0sRGuwMiRDFtPaS2hDKWvEbESAupWdxpvUDrfu63Ll4gAZC3MZQw8d9NT47ba03G8UhgGu3L1wGUNuDk0y+8W7p+EAzWXhyeizJnyJOLZtsHjLIstbcoJCAhkaCVZW7xBMxHlqKqselksGthNVfMVDCT3MubMBGmaNTVLwjtGqRmW73SC136Q9xhnIALAJDDTpO3WthZ44mMUNaZBlHeVrdtj6stxCR6jTarpJ8aYemmnktfX+iazee7geWtq67yIKpmUhXAGoO4VfDpWYw/Br1u7ne26zftXNbdyQqLcDAykTqvlrWlscMtu0XRZBP1jZdVmQBJs31UdR+bHmZBmzxHZq4gm2oYZdOVeuoSdYgEkR7uxJ38qMbDlWNNp2rdnP7eEK3szgBWvYc94qJW2jh5UnoQvrpUH5Oz320UI12ycx1jJbuQe6QQsgA69RWwt38QCV5hU5j7+IxCgfolFSFMzrtVpc4XiMuch7mk+zaxeB0+rzEBIJ8zQWxJtW7tW7+pzK3wu7cunWAoZsxzQQgzaeIIMTPjSJcazmR3Kk22ygSe6xdTJ3EZSZ26zW+weG5l5lPLUZVCm5bwynNLcxYAkGMmwkwZ2WpOM8FNshnRCVBIblXQuoYZSyXNDrOwqVqyt4o8qWn+fY53aeGbOD3mIl9wyjLp00iP7o8K3FhrSZcSy3RCKpgqUaUawABlkCU2J0kGo7vDBdskGyrDK2qjHGGYaknlusz4GnWeHk4XKwzQ9tYW4qHuPcY966o+3MFdYPrUit2OlKCUH5e/l5RddsOJWktWxcBdsuiIUNyDAJUOw00NU/bbji2MS9tkDE2VZTmAmSwZWXKSRC+IrK9oMaSSzsvMhgGmWVMzhUJ8BIiNPe30rQdvAPyiskQbFuQVBJm5eAho02/maslk5XXwMHbRTWuPWwcy2TnOUklgyuAASVhBlnpJMefSz4bxl77ZLNi0rZSzc17pglhPdRl3OuvhWOvupzsVIMJKghd2KkjxG2o/bRXZniYsX+YFZkKkFRJI6jTbcARpAJ61UpO7CpGixuLxQfKy4Iw0apmIBZVn2t09GY7fUIqHtBw3FgqRdUSSIS3aticpYbLrrp++Ks34wzNaKA5bgcjUQmgMXBqCZaNxEGrHtUTyyVDEgqYRmUmZU99NR46eFW2OZDFW71hFZrzl2ZxkCm33ZMOHCgTlg+U1Xc29/vF7/Hc/fUvFzfvEApcCoMozFzpOoLQXcnxk7daE/Jb+L/5b/w1U5b0xG34Oq4zstZws3bT3AMrI8sCVD6Eg5fh4jzqDs3g7Fi6PaXobu6uCJJ+sCp6zqCNjv1wnEP6TsUUChbDB1hptXVCkgaK3NOaJGv6I8arf64OwyMqK3kG8J3zabff607VSuJrjOEotZe/qdl7RdkreJIfmXAyrAErB1nquh139KruBOmGHLJcrOsxmWBG0dIOnkelYFv6WMZvyLWXxIuDy3zeM/OoOM9qLi3Fdj+cQXX0lVLdyAN4JXxmZ11ppXfKL2JinHjwyq14Ov8AHeCDE2TbS6QGytsO9EMsN0EgHb99ZvgmDt2CyM7BWMXJVSdNACOkR93WsRw/+krGLlshbRhW95HkRmaD3xIygdP3UHc7W4y+xeMOGZoIAYSYAMAt10oT2+XkGJ44pxn2NT254WcIkWHJ5z8syhRFABYkXGYgj9XYA/DnJxQXS2SAD7wIDMR9beQPAdJHnWsxHbjiuHyW7tu0gIUDPbOi6AZhn0gEaGKrsF2ie5DOlnKtwEIEUFtQIGaQfeBI8Aaa67FcUvL+Q3AIl7D33kIV5fOCwNFfNnQbBmAYRtmXYZoFQOKOrh1zWyvuKswg+yPHzJ1O5rbX+L86wzW7AkC2ZsWcrPDqAFjVo1MSYisswa4TcayjZyMhuqWbIVGVlOfx8NJmo5OSVL7skUotu/P8I1mD7V2Wt95wrjQmIHujUKzA9SNoMRtGW97IdurYd7N+9aVIzW7hZVUfattrHmI8+sVnuzfCrpRgps2vrBQjSQ2rFUDyYhBp0iri9wq9CqLeDAGgIwpUnQDvNMGdNaWONp2aJ9R7SPGX6l9xzi+AvLnXGYYXANPbWxmA+qdd9ND0PkYNZwjtVZst/wDkWShPeXmp81E6H8dj4pkRxO4i4i0cLYuE3GzMLSd2FRdJYZVhUJ6e08zTMEmIvWbiHD4AJlV3e0LLXFBJKkNbZoX2WunU+IqNbsOKXu+zdNP18HSOL4/AYkSuLwvM0g8633vBW1n0O49NxeB9oltwj3Ea3t76kr00g6jy1Hh4HA4i3YuK6smHGZSsqU7u3etyBlOg18zVNcwKEAiytzUonvgTqQgIYCZPyIoSaW0WYsGVp45R18TsXF8LbT2+GuKrCSyo66gakpr812jp0M2ExdnGKFvZeYB3biwCY6qejDqvx9OT3cKBzVOGsMcjLbJKKQxWJgk6gsdDGqjUVE2BXnXstiwFKrGqlQSYAWW7skxH6I8dYmvVfKyqSmo9n8HTR1ZsVcsPyr/t7R90t3jl8UY6yPsz6dCZuIYU215tsresxLJdHMCr4qWkhR6yN9dY5a3CgCpfC2VUW2ljkEPsCxmDJA0IMGeh0r8Jwu0bgXlqJRTl5y6FmeQCrd7ousmInealpeSe86fF/HTp/wBnWhwixdU3LFizmEZ7Fy2jjxAViMw8QQQPTWhcL2cwd8E2sNaS6vvWLiSjdDlbRl8N/I+NYnhvD0NzIq2MxGq5S0GWzSqjQ91d/teRqyXggODcZ0S+WGW6udTbUNBBgySSG+flTJWrFl7rar9f5La7isNhmNuFt5RqqoxK5v0xP6Piait8bw8Cb9ydJORx8hkBjUUNxzh7Ned1ic1sAFHaRlXvSoIgGZG+lUt/C4ljJssxiAShOg21/npVeLFBxtvv8iqc3dUaccewsgh7sT1zQd99B4H5U/8ALNvxuf8A871kfoWJ/sGiPsEakH8JPrUf5KxP+7/8h/fTSwY35+gI5Zx8FRxHBWzbDZQPZkgge80gqWIA1MtqABoBGtJxfhAtC1eBnOpbRNFgB7esyWMGdIAHrTMWG0zlgttgQcrBRqVBeF1Bdcs6fDWtYnBr1xreZTyUcqtslQeUbLhQqoJMCASxLSD51dNJukgQdJuWxOHcOuXLKMqS1wEKXW2UN3lm8baKwzuQquQScpBiSRVFlx2HWbrXbSZgJuLsH11yhim4jYbgDeOhdnsUXuuLoW0tj82sAMHu5jcJ1jZtOoFwis1/SxxYMbVpVLqUVlBzDvK1xdcrDN7wgeM+OqxjQ7SqysPD2eyHS3NyFLP7j3rcy/UhhCKcpgjQAHUU+x2eu4drQLEXlRni2ucLC3HYGBKvkHQESNJjS14LeIwuHzSoRFnMIAOqAep2AGpmrrA8bwjYe4zEWy6qi2ytxyqIipaEhNoBMxpOu1WzxRSW+5i6bqJZZTTjpOv3f9GF4XZF90shHukuDcDIM7lI97Me6IXx+VHcR7MXLdtcSALIkN9h0DFlOW2vukDKTtofKAbwHGh+JXnAyd0uyk95Cb1jMAx9T06+lXvbNmaxdCsCbmVFDFRsr8wAkj6pPyqmMLW2bMmSmopGD4ct24jopP8AscuYsBzHvpm0mYKzJG+tLwXBB7CsxLXXcG2GJItgu2gGs5j0iNZ3qzwXB7qqTc0y8kgW7gZoRxmjKxIJE7dYqb8n5UX/AGRA7gcNrluGBLAFiAQxOk6naaTPyxtcNr/Y3TJTvnr7QnFuEYdzFw/UVA/dDMe7cXKIOhzMNBswk6VQNwtbDpnsA2jKsS5BLAEq+ZTIGgMCNulXDcQ5j3M6AxzGRgw3TloUIVfdBcb6kDx1oPiHEOYhy95EaXC9/KgE5mgd0SAJncxV8+PFtdymF80n28ga4PmOB3blx7cu7kNL5gBlMdwALGknRtqtcVYaxlXD8pGYCy57x791WPNJOryJj7MkbalOGcLzszQOXKJpIBIBcBSNRpvB6iiOP8Jm4tzOYW2/dzH84EhXC+GUamfDzpcUeWNTEzdRGGf2F+93Xy9ALC8DuXJFtlhSwZmOpCKIjSDmLAaeFEDECzYTDypuriblxlYSua2Gt5cvUaTJj01o/sTwm3fR+arModJRmOQnuz3RA1KgkGdqzPa9E+l4gJdysGB6ySVBYT5HoN/WRSTxKjp4+vnKVy3oKTC5jLZdd4zfvqJjbFzJqBChjqRmLkLA8iBqes7dYUV7isnMRGWFJU3Wfu7Me8AC0eHjXsTdOGtga3jmJYlWQrsQSTOY9Z9KEIpMPUddkyR4lxi2W4js75rtvMdMq2xbEAKyr7rGSwbT3fWcza4i2YKUVu8O7rBzepkb+NW9uyfo13Qs7sykFiDmLFQs6Zp21++KA4fYtwha3LlGUyzAq4lM2Wdxv4VONif8qSd/mHcH4tyybwAlUuaIBAfKQoltcssN9Y8auOE8fVLFwXQ2aRcJtqO9oCztEAEn4ST4UJ2TNhLF1MRbLFrhIWJBUKmWT07wPnUnB+UcNct3sMGchgtw5WKllIJUnaDtFNBcX30JlyvNHlJb0vmHYnGFbnLfHXsxKjW1B72g2sxO3X5ULfxeKW7cU3ph1AULa0VpPeOUwYKRvuapMFhLYtXucM18BjbYXGLKVXukBH+14iade4ipdrjZVBOhYP3u6BlaFInujfTSqcca1/AufdcTR4S5iHVs17Kc4AYGyqhQWD6MvegAGQdSyj1i/LWH/wDEn/yk/wDbqp4dx9j7K0qFiGAyhC2WAWVTpocoJ9KH/qefH7n/AIKM4J1uvkJhc4tpm6wnA7iGVP1AksSTlUkqDCrpJYx4mqXCcUD3Fw6vcF03byllXuZlZizkgjSCo0MzEjx13Jun7f8AzD51lb/CiiPfIXNZxd660kaI5OYDr7hRo65fOrnorq/BJxzEYizcuslwIjB3JUAmLYCtmBUzOXSs9jb1y7cwxvuzEC2ZyqkK14BwsATHd18qscfcd7N4czmMVZ2ZRmtlGaEtoSAQJJbXznpTOI8Eu3LysOYUyqJYqIJdCwQCYUKDEwSRtFOmkKlJqheJ4gJjrdlsQeQxVokGCoPdYjXMXVdzMNTr18XMV3HHKgkkiSchUCGbvAkaH0pnHuy1vMgtLdY+0Lsx0kp7M5gBrnynQbTNXl3AwbegMWBb0yyHU28pVNwCocaClTTey2MeOkYDGYwfSbt2yWtsboVcpyEIEbN7p8VU6eFb7CYBreCGOJu3sRy1YK7sy5XKCFQbd3b086quK9lzFw2rahuc1wQANMhXlhtAokk7kVNw/iGMBUYi8tu0ltFVbZtkHKAAHPeaQB6TtsKCaEcXZKOK4o2mcotv3cg5bAhswnMpJMRMH9lVuHv429iLYubKpfKMgQo0KjgMYJzBiDuPAVcYrFYZ5LMXOk5Q2vQeE0NaKMQ9rCXnZRlBOhC+snSg5WNGKjezO37NwtiM7Kt2bdtVGUL7Z2vEHLvrkM9TAmpkwiM2KCkpbLMqkayihxlIzAwfZkHWr9+G32IJwmUgggNcUfEzBp+H7PXgCMtlJ+0S8TqYyqR8yaKYKRmezl8o1tnzZeWATB98kKAR10gTFXPaG4LyeyD55yE5dMrFQ+nXT0OlWY7MXD71+PHJbWPnIomz2aQTL3SSZPfAn1CrP306ySUePgzvpsbzLM75JUV/BOMNZRczIhITOGQe9JZyMsD3i3iaz97hoN65iS9u4ZLRdZVWCCATmOpitvb7OWAZ5YJ31Ltr6MxBouzwq2uqogPiqqD8wJpLZemkcn4V9KXE2z7QkN3guZoXVSPKVJj1Fae7hGuks2GuZifrkLm0AnvEeEfCt/aWNN9QdddRMEeG9TG4IICqJ8hp6VKJyObXuCXmtm0LBQFwwOZSBoZzQx1kkwAdtdassHwRxA5YUDQkak6QIJYbaHbXYwK3QxA2yiO703gR+2l+keIHy2jaNaKuqA3ZjLHZ1gIa9cPj7n8BgaUwdlbC6lMx82ck/M61thiIPuiJ8Okkn8fuFILw2KgD0PjP8/8AepROTMNd4aqa28OCQZmcmvnlGtVfGsJjL9s2uTZVTH13YgjYgwBPwrojQToPHSlFkdQPhJ/+KNAs5Jwbs5fw7vcuZVC2bsNmkKxQgMQN4mfUCup/kbC+LfI/upnEltradnUZAjFwYEqBLCekiqL/AOqNn/d8R/hT99XYuCXvFeTm3otTxpx7yqfLmRPlBJNNsY+2SfYsC2pygEn1IEmrhAo2RB6IgPziiFcxEmPCTWU0cmZbGcJN3nBkuqLhtkEJBAtkECWIAmNfWrKwlwAAoCeru9sfNbYJ+VWmQDoPlUV1o2o0DkwW5hbhjvqvmiFvmLgpjcHzDv37x8ly2v8AR+6iy5py0aJyZVt2aw0yULHpzHzx9wP30Rb4PYX3bSD0Gb7mkUcBSkVKFsHXCouwC/qgL/pAp5X1PqSfxp7GkNGgWNy0uWlpJokPRSGlpBUIeivTSNSVKAOpaQV4VCCjWnZR4/LX91QsaituTvUIElvX5/sr2Y1DmqQ7VCDi5ppY0h2qMmoEbiBmVgeoI121Ea1xn8l3f7N/mtdmqn5x8v8ACv7qgT//2Q==' },
];

/* ─────────────────────────── MAIN COMPONENT ─────────────────────────── */
const About = () => {
  const navigate = useNavigate();
  const [hoveredService, setHoveredService] = useState(null);

  return (
    <div className="min-h-screen bg-gray-50 overflow-x-hidden" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <TopBar />
      <Navbar />

      {/* ══════════════════════ HERO ══════════════════════ */}
      <section className="relative min-h-[92vh] flex items-center pt-28 overflow-hidden bg-gray-50">
        {/* bg image */}
        <div className="absolute inset-0 z-0">
          <div className="w-full h-full bg-cover bg-center"
            style={{ backgroundImage: 'url(https://media.istockphoto.com/id/1460755337/photo/white-color-theme-modern-style-office-with-exposed-concrete-floor-and-a-lot-of-plant-3d.jpg?s=612x612&w=0&k=20&c=PX1TFWVrLL34jgkmFREmxrzy3M4rqhBk4NMrHFOTmo8=)' }}>
            <div className="absolute inset-0 bg-gray-900/82" />
            <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 via-gray-900/70 to-transparent" />
          </div>
        </div>

        {/* grid overlay */}
        <div className="absolute inset-0 z-0 opacity-10"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.05) 1px,transparent 1px)',
            backgroundSize: '64px 64px'
          }} />

        {/* hero content */}
        <div className="max-w-7xl mx-auto px-4 mb-8 sm:px-6 lg:px-8 relative z-10 w-full py-16">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-3 mb-6">
              <div className="h-px w-12 bg-white" />
              <span className="text-xs font-semibold text-white uppercase tracking-widest">About Strydo Technologies</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-light text-white leading-none mb-6">
              Who We
              <span className="block font-semibold mt-2">Really Are</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.8 }}
              className="text-base md:text-lg text-gray-300 mb-10 leading-relaxed max-w-2xl">
              Strydo Technologies Pvt. Ltd. — a passionate team of innovators, developers and educators dedicated to transforming businesses and empowering students across India since 2012.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.8 }}
              className="flex flex-wrap gap-4">
              {/* Primary CTA */}
              <motion.button
                onClick={() => navigate('/contact')}
                className="group px-8 py-4 bg-white text-gray-900 font-medium text-sm relative overflow-hidden shadow-lg"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}>
                <span className="relative z-10 flex items-center gap-2">
                  Get In Touch
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </span>
                <span className="absolute inset-0 bg-gray-100 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300 ease-out" />
              </motion.button>

              {/* Secondary CTA */}
              <motion.button
                onClick={() => document.getElementById('services-section')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 bg-transparent text-white font-medium text-sm border border-white/40 backdrop-blur-sm hover:bg-white/10 hover:border-white/70 transition-all duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}>
                Our Services
              </motion.button>
            </motion.div>
          </div>
        </div>

        {/* stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.8 }}
          className="absolute bottom-0 left-0 right-0 z-10 bg-white/10 backdrop-blur-md border-t border-white/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/20">
              {stats.map((s, i) => (
                <motion.div
                  key={i}
                  className="flex items-center gap-3 py-5 px-6 cursor-default transition-colors duration-200 hover:bg-white/10"
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: 'spring', stiffness: 300 }}>
                  <s.icon className="w-5 h-5 text-white/50 flex-shrink-0" />
                  <div>
                    <div className="text-xl font-bold text-white leading-tight">{s.value}</div>
                    <div className="text-xs text-white/60 font-medium tracking-wide">{s.label}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* ══════════════════════ SERVICES ══════════════════════ */}
      <section id="services-section" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-16">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="h-px w-10 bg-gray-900" />
              <span className="text-xs font-semibold text-gray-900 uppercase tracking-widest">What We Do</span>
              <div className="h-px w-10 bg-gray-900" />
            </div>
            <h2 className="text-4xl sm:text-5xl font-light text-gray-900 leading-tight">
              Our <span className="font-semibold">Services</span>
            </h2>
            <p className="mt-4 text-base text-gray-600 max-w-xl mx-auto leading-relaxed">
              Comprehensive technology solutions designed to accelerate your digital transformation.
            </p>
          </FadeUp>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc, i) => (
              <FadeUp key={i} delay={i * 0.06}>
                {/* 
                  FIX: Removed conflicting framer-motion hover on parent and 
                  CSS group-hover fill animation. Now using a clean CSS-only 
                  fill approach with stable z-index layering.
                */}
                <div
                  onClick={() => navigate(svc.path)}
                  onMouseEnter={() => setHoveredService(i)}
                  onMouseLeave={() => setHoveredService(null)}
                  className="group bg-white border border-gray-200 p-8 cursor-pointer relative overflow-hidden 
                             hover:border-gray-900 hover:shadow-2xl hover:-translate-y-2 
                             transition-all duration-300 ease-out h-full"
                >
                  {/* Fill layer — sits behind content */}
                  <span
                    className="absolute inset-0 bg-gray-900 translate-y-full group-hover:translate-y-0 
                               transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] z-0"
                  />

                  {/* Content — always on top */}
                  <div className="relative z-10">
                    {/* Icon box */}
                    <div className="w-14 h-14 bg-gray-100 group-hover:bg-white/15 rounded-xl 
                                    flex items-center justify-center mb-6 transition-colors duration-300">
                      <svc.icon className="w-7 h-7 text-gray-900 group-hover:text-white transition-colors duration-300" />
                    </div>

                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-white mb-3 transition-colors duration-300">
                      {svc.name}
                    </h3>
                    <p className="text-sm text-gray-600 group-hover:text-gray-300 leading-relaxed transition-colors duration-300">
                      {svc.desc}
                    </p>

                    <div className="mt-6 flex items-center gap-2 text-gray-900 group-hover:text-white transition-colors duration-300">
                      <span className="text-xs font-semibold uppercase tracking-wider">Learn More</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" />
                    </div>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════ OUR STORY ══════════════════════ */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-16">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="h-px w-10 bg-gray-900" />
              <span className="text-xs font-semibold text-gray-900 uppercase tracking-widest">Our Journey</span>
              <div className="h-px w-10 bg-gray-900" />
            </div>
            <h2 className="text-4xl sm:text-5xl font-light text-gray-900">
              That's How <span className="font-semibold">Strydo Started</span>
            </h2>
          </FadeUp>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Image */}
            <FadeUp delay={0.1}>
              <div className="relative">
                <div className="overflow-hidden group">
                  <img
                    src="https://strydotech.com/wp-content/uploads/2021/06/d7b6593b-34e5-4a84-aa6e-1f25b1cf7901-1024x768-1.jpg"
                    alt="Strydo Company"
                    className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 bg-gray-900 text-white p-6 w-36 h-36 flex flex-col items-center justify-center shadow-xl">
                  <span className="text-3xl font-light">2012</span>
                  <span className="text-xs font-medium uppercase tracking-wide mt-1 text-gray-400">Founded</span>
                </div>
              </div>
            </FadeUp>

            {/* Text */}
            <FadeUp delay={0.2}>
              <div className="space-y-6 pl-0 lg:pl-4">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-full">
                  <Clock className="w-4 h-4 text-gray-700" />
                  <span className="text-sm font-semibold text-gray-700">Est. 2012</span>
                </div>
                <h3 className="text-3xl font-light text-gray-900 leading-snug">
                  A Grand Beginning <br /><span className="font-semibold">With a Grand Vision</span>
                </h3>
                <p className="text-base text-gray-600 leading-relaxed">
                  In the year of 2012, we started our journey with all the blessings from our well-wishers. A grand opening ceremony was held with the presence of <strong className="text-gray-900">Thiru. Dr. G. Viswanathan</strong>, marking the birth of Strydo Technologies Pvt. Ltd.
                </p>
                <p className="text-base text-gray-600 leading-relaxed">
                  What started as a vision to empower students and businesses through technology has grown into a multi-location enterprise serving thousands of students and hundreds of organizations across India.
                </p>

                <div className="grid grid-cols-2 gap-4 pt-2">
                  {[
                    ['10,000+', 'Students Trained'],
                    ['100+',    'Webinars & Programs'],
                    ['3+',      'Locations in India'],
                    ['10+',     'Years of Excellence']
                  ].map(([val, lbl], i) => (
                    <motion.div
                      key={i}
                      className="border border-gray-200 p-4 cursor-default
                                 hover:border-gray-900 hover:shadow-md 
                                 transition-all duration-300 group"
                      whileHover={{ y: -3 }}
                    >
                      <div className="text-2xl font-light text-gray-900 group-hover:font-semibold transition-all duration-300">
                        {val}
                      </div>
                      <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mt-1">{lbl}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ══════════════════════ LOCATIONS ══════════════════════ */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-16">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="h-px w-10 bg-gray-900" />
              <span className="text-xs font-semibold text-gray-900 uppercase tracking-widest">Where We Are</span>
              <div className="h-px w-10 bg-gray-900" />
            </div>
            <h2 className="text-4xl sm:text-5xl font-light text-gray-900">
              Our <span className="font-semibold">Locations</span>
            </h2>
            <p className="mt-4 text-base text-gray-600 max-w-xl mx-auto leading-relaxed">
              Strategically present across South India to serve businesses and students better.
            </p>
          </FadeUp>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {locations.map((loc, i) => (
              <FadeUp key={i} delay={i * 0.1}>
                <div className="group relative overflow-hidden cursor-default hover:-translate-y-2 transition-transform duration-300">
                  <div className="overflow-hidden">
                    <img
                      src={loc.img}
                      alt={loc.city}
                      className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/30 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="flex items-center gap-2 mb-1">
                      <MapPin className="w-4 h-4 text-white/70" />
                      <span className="text-xs text-white/70 font-medium uppercase tracking-widest">{loc.state}</span>
                    </div>
                    <p className="text-xl font-semibold text-white">{loc.city}</p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════ CSR ══════════════════════ */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-16">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="h-px w-10 bg-gray-900" />
              <span className="text-xs font-semibold text-gray-900 uppercase tracking-widest">2016–2017</span>
              <div className="h-px w-10 bg-gray-900" />
            </div>
            <h2 className="text-4xl sm:text-5xl font-light text-gray-900">
              Strydo's <span className="font-semibold">CSR Activities</span>
            </h2>
            <p className="mt-4 text-base text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Apart from Workshops and Internships, Strydo also participates in CSR activities, joining hands with JCI (NGO) to create social impact.
            </p>
          </FadeUp>

          <FadeUp delay={0.1}>
            <div className="bg-gray-50 border border-gray-200 overflow-hidden hover:shadow-2xl transition-shadow duration-500">
              <div className="grid lg:grid-cols-2">
                {/* Image side */}
                <div className="relative overflow-hidden">
                  <img
                    src="https://strydoprojects.com/wp-content/uploads/2021/11/Untitled-1.png"
                    alt="Strydo CSR"
                    className="w-full h-80 lg:h-full object-cover hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute inset-0 bg-gray-900/15 hover:bg-gray-900/5 transition-colors duration-500" />
                </div>

                {/* Text side */}
                <div className="p-10 lg:p-12 flex flex-col justify-center bg-white">
                  {/* partner logos */}
                  <div className="flex items-center gap-4 mb-8">
                    {[
                      'https://strydoprojects.com/wp-content/uploads/2021/11/PngItem_733239-1536x853.png',
                      'https://strydoprojects.com/wp-content/uploads/2021/11/Logo_JCI.png'
                    ].map((src, i) => (
                      <div
                        key={i}
                        className="bg-gray-50 border border-gray-200 p-3 rounded-xl 
                                   hover:border-gray-900 hover:shadow-md hover:-translate-y-1
                                   transition-all duration-300"
                      >
                        <img src={src} alt={`Partner ${i + 1}`} className="h-12 w-auto object-contain" />
                      </div>
                    ))}
                  </div>

                  <h3 className="text-2xl font-light text-gray-900 mb-4 leading-snug">
                    Joining Hands with <span className="font-semibold">JCI (NGO)</span>
                  </h3>
                  <p className="text-base text-gray-600 leading-relaxed mb-6">
                    Strydo Technologies actively engages in community service, partnering with JCI — a global network of young active citizens — to conduct workshops, drive social programs, and create meaningful impact beyond the corporate world.
                  </p>

                  <div className="flex flex-wrap gap-3">
                    {['Community Workshops', 'Youth Empowerment', 'Social Initiatives', 'Skill Development'].map((tag, i) => (
                      <span
                        key={i}
                        className="px-3 py-1.5 bg-gray-100 text-xs font-semibold text-gray-700 uppercase tracking-wide 
                                   hover:bg-gray-900 hover:text-white transition-colors duration-300 cursor-default"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ══════════════════════ FOUNDER ══════════════════════ */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-16">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="h-px w-10 bg-gray-900" />
              <span className="text-xs font-semibold text-gray-900 uppercase tracking-widest">Leadership</span>
              <div className="h-px w-10 bg-gray-900" />
            </div>
            <h2 className="text-4xl sm:text-5xl font-light text-gray-900">
              Our <span className="font-semibold">Founder's Speech</span>
            </h2>
          </FadeUp>

          <div className="grid lg:grid-cols-5 gap-12 items-start">
            {/* Founder photo */}
            <FadeUp delay={0.1} className="lg:col-span-2">
              <div className="relative">
                <div className="overflow-hidden group">
                  <img
                    src="https://strydotech.com/wp-content/uploads/2021/06/Founder-Photo-1024x576-1.jpg"
                    alt="Mr. Venkata Krishnan – Founder"
                    className="w-full object-cover h-96 group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gray-900 text-white p-6">
                  <p className="text-base font-semibold">Mr. Venkata Krishnan</p>
                  <p className="text-xs text-gray-400 uppercase tracking-widest mt-1">Founder &amp; CEO — Strydo Technologies</p>
                </div>
              </div>
            </FadeUp>

            {/* Speech content */}
            <FadeUp delay={0.2} className="lg:col-span-3">
              <div className="relative">
                <div className="text-8xl font-light text-gray-200 absolute -top-8 -left-4 leading-none select-none">"</div>
                <div className="relative z-10 space-y-5 pt-6">
                  <p className="text-base text-gray-600 leading-relaxed">
                    Mr. Venkata Krishnan is a serial entrepreneur, mentor and an excellent manager. He started his career as a <strong className="text-gray-900">Business Analyst</strong> and now with over <strong className="text-gray-900">10 years of experience</strong> in the field of Education.
                  </p>
                  <p className="text-base text-gray-600 leading-relaxed">
                    He is a fountain head of innovative ideas who strives to create opportunities for students, to impart them with knowledge in current trending technologies of the world such as <strong className="text-gray-900">Machine Learning, Artificial Intelligence, Data Science, IoT and Embedded Systems</strong>.
                  </p>
                  <p className="text-base text-gray-600 leading-relaxed">
                    A highly enthusiastic and passionate leader, he has dedicated his life to motivate his employees and offer students the necessary training needed to achieve their goals with full confidence and enthusiasm.
                  </p>
                  <p className="text-base text-gray-600 leading-relaxed">
                    His impeccable thirst for innovation has made him expand services to over <strong className="text-gray-900">3 locations all over India</strong>, training <strong className="text-gray-900">10,000+ students</strong> and organizing <strong className="text-gray-900">100+ webinars</strong> with top mentors from various industries.
                  </p>

                  <div className="grid grid-cols-3 gap-4 mt-8">
                    {[
                      ['10+',  'Years Experience'],
                      ['10K+', 'Students'],
                      ['100+', 'Webinars']
                    ].map(([v, l], i) => (
                      <motion.div
                        key={i}
                        className="text-center border border-gray-200 p-4 cursor-default
                                   hover:border-gray-900 hover:shadow-md 
                                   transition-all duration-300 group"
                        whileHover={{ y: -4 }}
                      >
                        <div className="text-2xl font-light text-gray-900 group-hover:font-semibold transition-all duration-300">{v}</div>
                        <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mt-1">{l}</div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ══════════════════════ MISSION & VISION ══════════════════════ */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-16">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="h-px w-10 bg-gray-900" />
              <span className="text-xs font-semibold text-gray-900 uppercase tracking-widest">Direction</span>
              <div className="h-px w-10 bg-gray-900" />
            </div>
            <h2 className="text-4xl sm:text-5xl font-light text-gray-900">
              Mission &amp; <span className="font-semibold">Vision</span>
            </h2>
          </FadeUp>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                icon: Target,
                label: 'Our Vision',
                title: 'The Go-To Technology Partner',
                body: 'Strydo Technologies Pvt. Ltd. is the go-to provider of all Corporate, Institutions and Self-reliant students for complete training and developmental needs. We aspire to be a top-notch and most trust worthy training academy by providing creative learning modules for our clients by understanding their specific needs and ensure top quality service.',
              },
              {
                icon: Rocket,
                label: 'Our Mission',
                title: 'Leading Through Innovation',
                body: 'Strydo Technologies Pvt. Ltd. — being one of the leading academies — provides a unique portfolio of training modules striving to surpass competitors in quality, innovation and value to elevate the image of Strydo Technologies Pvt. Ltd. and be the most trust worthy training academy.',
              },
            ].map((card, i) => (
              <FadeUp key={i} delay={i * 0.15}>
                {/* 
                  FIX: Same pattern as services — CSS translate fill + stable z-index,
                  no conflicting whileHover scaleX on framer overlay.
                */}
                <div
                  className="group bg-white border border-gray-200 p-10 h-full cursor-default relative overflow-hidden
                             hover:border-gray-900 hover:shadow-2xl hover:-translate-y-2
                             transition-all duration-300 ease-out"
                >
                  {/* Fill layer */}
                  <span
                    className="absolute inset-0 bg-gray-900 -translate-x-full group-hover:translate-x-0 
                               transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] z-0"
                  />

                  {/* Content */}
                  <div className="relative z-10">
                    <div className="w-14 h-14 bg-gray-100 group-hover:bg-white/15 rounded-xl 
                                    flex items-center justify-center mb-6 transition-colors duration-300">
                      <card.icon className="w-7 h-7 text-gray-900 group-hover:text-white transition-colors duration-300" />
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-widest text-gray-500 group-hover:text-gray-400 transition-colors duration-300">
                      {card.label}
                    </span>
                    <h3 className="text-2xl font-light text-gray-900 group-hover:text-white mt-2 mb-4 transition-colors duration-300">
                      {card.title}
                    </h3>
                    <p className="text-base text-gray-600 group-hover:text-gray-200 leading-relaxed transition-colors duration-300">
                      {card.body}
                    </p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;


/*
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import { motion, AnimatePresence } from 'framer-motion';
import { Footer } from './FeaturesSection';
import {
  ChevronDown, Code, Smartphone, TrendingUp, Cloud, Server, Database, Cpu, Globe, Boxes,
  Shield, Zap, Users, Award, Star, ArrowRight, Linkedin, Twitter, Facebook, Instagram,
  Mail, Phone, MapPin, ChevronLeft, ChevronRight, CheckCircle, Target, Clock, ThumbsUp,
  Lightbulb, Menu, X, ExternalLink, Sparkles, Rocket, Heart, Briefcase, Layout, BarChart3,
  Lock, Layers, GitBranch, Monitor, Wifi, Settings, Brain, Activity, ShieldCheck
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
            <motion.div
              animate={isPaused ? {} : { x: [0, -2000] }}
              transition={{ x: { repeat: Infinity, repeatType: "loop", duration: 40, ease: "linear" } }}
              className="flex gap-8 sm:gap-12 whitespace-nowrap"
            >
              {[...offers, ...offers, ...offers].map((offer, i) => (
                <span key={i} onClick={() => navigate(offer.route)}
                  onMouseEnter={() => { setIsPaused(true); setHoveredIndex(i); }}
                  onMouseLeave={() => { setIsPaused(false); setHoveredIndex(null); }}
                  className={`text-xs font-medium tracking-wide transition-all duration-300 cursor-pointer ${hoveredIndex === i ? 'text-yellow-300 scale-105' : hoveredIndex !== null ? 'opacity-50' : ''}`}>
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

const FadeUp = ({ children, delay = 0, className = '' }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.7, delay, ease: 'easeOut' }}
    className={className}
  >
    {children}
  </motion.div>
);

const services = [
  { name: 'ERP Tools', path: '/erp-services', icon: Database, desc: 'Streamline business operations with powerful enterprise solutions.' },
  { name: 'Digital Marketing', path: '/dm-services', icon: TrendingUp, desc: 'Drive growth through data-driven digital campaigns.' },
  { name: 'IoT Services', path: '/iot-services', icon: Cpu, desc: 'Connect the physical and digital world seamlessly.' },
  { name: 'Web Development', path: '/web-services', icon: Globe, desc: 'Build stunning, blazing-fast websites and web apps.' },
  { name: 'App Development', path: '/app-services', icon: Smartphone, desc: 'Craft intuitive mobile experiences for iOS & Android.' },
  { name: 'Cloud Services', path: '/awsCloud-services', icon: Cloud, desc: 'Scale with confidence on managed cloud infrastructure.' },
  { name: 'AWS Services', path: '/awsCloud-services', icon: Server, desc: 'Leverage Amazon Web Services for enterprise scale.' },
  { name: 'Docker', path: '/docker-services', icon: Boxes, desc: 'Containerize and orchestrate with precision.' },
  { name: 'DevOps', path: '/devOps-services', icon: Code, desc: 'Accelerate delivery through modern DevOps culture.' }
];

const About = () => {
  const navigate = useNavigate();
  const [activeService, setActiveService] = useState(null);

  return (
    <div className="min-h-screen bg-gray-50 overflow-x-hidden" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <TopBar />
      <Navbar />

      <section className="relative min-h-screen flex items-center justify-center pt-28 bg-gray-50 overflow-hidden">
     
        <div className="absolute inset-0 z-0">
          <div className="w-full h-full bg-cover bg-center bg-fixed"
            style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80)' }}>
            <div className="absolute inset-0 bg-gray-900/85" />
          </div>
        </div>

        <div className="absolute inset-0 z-0 overflow-hidden opacity-10">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="absolute h-px bg-white w-full"
              style={{ top: `${15 + i * 15}%`, transform: `rotate(-3deg) translateX(-5%)`, width: '110%' }} />
          ))}
        </div>

        <div className="relative z-10 text-center max-w-5xl mx-auto px-4 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-3 mb-8 justify-center">
            <div className="h-px w-12 bg-white" />
            <span className="text-xs font-semibold text-white uppercase tracking-widest">Strydo Technologies Pvt. Ltd.</span>
            <div className="h-px w-12 bg-white" />
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-light text-white leading-none mb-6">
            Innovating Since
            <span className="block font-semibold mt-3">2012</span>
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.8 }}
            className="text-base md:text-lg text-gray-300 mb-12 leading-relaxed max-w-2xl mx-auto">
            Empowering businesses and students across India with enterprise technology solutions, world-class training, and a passion for innovation.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-wrap gap-4 justify-center mb-16">
            <motion.button onClick={() => navigate('/contact')}
              className="group px-8 py-4 bg-white text-gray-900 font-medium text-sm relative overflow-hidden shadow-lg"
              whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.98 }}>
              <span className="relative z-10 flex items-center gap-2">Start a Project <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></span>
              <motion.div className="absolute inset-0 bg-gray-100" initial={{ x: '-100%' }} whileHover={{ x: 0 }} transition={{ duration: 0.3 }} />
            </motion.button>
            <motion.button onClick={() => document.getElementById('svc-section')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 bg-transparent text-white font-medium text-sm border border-white/50 backdrop-blur-sm hover:bg-white/10 hover:border-white transition-all duration-300"
              whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.98 }}>
              Explore Services
            </motion.button>
          </motion.div>

         
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {[['10K+', 'Students Trained'], ['100+', 'Webinars & Programs'], ['6+', 'Locations Across India'], ['10+', 'Years of Excellence']].map(([v, l], i) => (
              <motion.div key={i}
                className="bg-white/10 backdrop-blur-sm border border-white/20 p-5 text-center hover:bg-white/20 hover:border-white/40 transition-all duration-300 group"
                whileHover={{ y: -4, scale: 1.02 }}>
                <div className="text-2xl font-light text-white group-hover:font-semibold transition-all">{v}</div>
                <div className="text-xs text-white/60 font-medium uppercase tracking-wide mt-1">{l}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
        <motion.div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
          animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }}>
          <div className="w-6 h-10 border-2 border-white/40 rounded-full flex items-start justify-center pt-2">
            <div className="w-1.5 h-1.5 bg-white rounded-full" />
          </div>
        </motion.div>
      </section>

      <section id="svc-section" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="mb-16">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 border-b border-gray-200 pb-8">
              <div>
                <div className="inline-flex items-center gap-3 mb-4">
                  <div className="h-px w-10 bg-gray-900" />
                  <span className="text-xs font-semibold text-gray-900 uppercase tracking-widest">Our Expertise</span>
                </div>
                <h2 className="text-4xl sm:text-5xl font-light text-gray-900">Services We <span className="font-semibold">Specialise In</span></h2>
              </div>
              <p className="text-base text-gray-600 max-w-sm leading-relaxed md:text-right">
                From startups to enterprises — we cover every dimension of your digital journey.
              </p>
            </div>
          </FadeUp>

          <div className="grid lg:grid-cols-2 gap-8 items-start">
            <div className="space-y-3">
              {services.map((svc, i) => (
                <FadeUp key={i} delay={i * 0.05}>
                  <motion.div
                    onClick={() => navigate(svc.path)}
                    onHoverStart={() => setActiveService(i)}
                    onHoverEnd={() => setActiveService(null)}
                    className="group flex items-center justify-between border border-gray-200 bg-white p-5 cursor-pointer hover:border-gray-900 hover:bg-gray-900 transition-all duration-300"
                    whileHover={{ x: 8 }}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-gray-100 group-hover:bg-white/20 flex items-center justify-center transition-colors duration-300">
                        <svc.icon className="w-5 h-5 text-gray-700 group-hover:text-white transition-colors duration-300" />
                      </div>
                      <div>
                        <span className="text-base font-semibold text-gray-900 group-hover:text-white transition-colors duration-300">{svc.name}</span>
                        <p className="text-xs text-gray-500 group-hover:text-gray-300 mt-0.5 transition-colors duration-300">{svc.desc}</p>
                      </div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-white group-hover:translate-x-2 transition-all duration-300" />
                  </motion.div>
                </FadeUp>
              ))}
            </div>

            <FadeUp delay={0.3} className="hidden lg:block sticky top-32">
              <div className="relative overflow-hidden bg-gray-900 p-10 h-full min-h-[520px] flex flex-col justify-between">
                <div>
                  <div className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">Highlighted Service</div>
                  <AnimatePresence mode="wait">
                    {activeService !== null ? (
                      <motion.div key={activeService}
                        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}>
                        <div className="w-16 h-16 bg-white/10 flex items-center justify-center mb-6">
                          {React.createElement(services[activeService].icon, { className: 'w-8 h-8 text-white' })}
                        </div>
                        <h3 className="text-3xl font-light text-white mb-4">{services[activeService].name}</h3>
                        <p className="text-base text-gray-400 leading-relaxed">{services[activeService].desc}</p>
                        <button onClick={() => navigate(services[activeService].path)}
                          className="mt-8 flex items-center gap-2 text-sm font-semibold text-white group">
                          <span>Explore Service</span>
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                        </button>
                      </motion.div>
                    ) : (
                      <motion.div key="default"
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <h3 className="text-3xl font-light text-white mb-4">Hover a service to explore</h3>
                        <p className="text-base text-gray-400 leading-relaxed">We offer a comprehensive range of technology and digital solutions, each tailored to help your business thrive in the digital era.</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                
                <div className="mt-8 grid grid-cols-3 gap-3">
                  {services.map((s, i) => (
                    <div key={i}
                      className={`p-3 flex items-center justify-center transition-all duration-300 ${activeService === i ? 'bg-white/20 border border-white/40' : 'bg-white/5 border border-white/10'}`}>
                      <s.icon className={`w-5 h-5 transition-colors duration-300 ${activeService === i ? 'text-white' : 'text-white/40'}`} />
                    </div>
                  ))}
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeUp delay={0.1}>
              <div className="space-y-6">
                <div className="inline-flex items-center gap-3">
                  <div className="h-px w-10 bg-gray-900" />
                  <span className="text-xs font-semibold text-gray-900 uppercase tracking-widest">Est. 2012</span>
                </div>
                <h2 className="text-4xl sm:text-5xl font-light text-gray-900 leading-tight">
                  That's How<br /><span className="font-semibold">Strydo Started</span>
                </h2>
                <p className="text-base text-gray-600 leading-relaxed">
                  In 2012, we began our journey with the blessings of our well-wishers. A grand opening ceremony was held with the presence of <strong className="text-gray-900">Thiru. Dr. G. Viswanathan</strong>, marking the founding of Strydo Technologies Pvt. Ltd.
                </p>
                <p className="text-base text-gray-600 leading-relaxed">
                  From a single location to 6+ across India, from a handful of students to 10,000+, our journey is defined by relentless commitment to quality, innovation, and impact.
                </p>
                <div className="pt-4 grid grid-cols-2 gap-4">
                  {[['2012', 'Year Founded'], ['6+', 'Locations'], ['10K+', 'Students Trained'], ['100+', 'Programs Organized']].map(([v, l], i) => (
                    <motion.div key={i} className="group border border-gray-200 bg-gray-50 p-5 hover:border-gray-900 hover:bg-white hover:shadow-lg transition-all duration-300" whileHover={{ y: -4 }}>
                      <div className="text-2xl font-light text-gray-900 group-hover:font-semibold transition-all">{v}</div>
                      <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mt-1">{l}</div>
                      <motion.div className="h-0.5 bg-gray-900 mt-3" initial={{ width: 0 }} whileHover={{ width: '100%' }} transition={{ duration: 0.3 }} />
                    </motion.div>
                  ))}
                </div>
              </div>
            </FadeUp>

            <FadeUp delay={0.2}>
              <div className="relative">
                <motion.div className="overflow-hidden" whileHover={{ scale: 1.02 }} transition={{ duration: 0.4 }}>
                  <img src="https://strydotech.com/wp-content/uploads/2021/06/d7b6593b-34e5-4a84-aa6e-1f25b1cf7901-1024x768-1.jpg"
                    alt="Strydo Office" className="w-full h-[460px] object-cover" />
                </motion.div>
                <div className="absolute inset-0 border-2 border-gray-900 translate-x-5 translate-y-5 -z-10 pointer-events-none" />
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-16">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="h-px w-10 bg-gray-900" />
              <span className="text-xs font-semibold text-gray-900 uppercase tracking-widest">CSR | 2016–2017</span>
              <div className="h-px w-10 bg-gray-900" />
            </div>
            <h2 className="text-4xl sm:text-5xl font-light text-gray-900">Giving Back to <span className="font-semibold">Society</span></h2>
            <p className="mt-4 text-base text-gray-600 max-w-xl mx-auto leading-relaxed">
              Strydo joins hands with JCI (NGO) — going beyond business to create meaningful social impact through community programs.
            </p>
          </FadeUp>

          <div className="grid lg:grid-cols-3 gap-6">
            <FadeUp delay={0.1} className="lg:col-span-2">
              <motion.div className="overflow-hidden group relative h-80" whileHover={{ scale: 1.01 }} transition={{ duration: 0.4 }}>
                <img src="https://strydoprojects.com/wp-content/uploads/2021/11/Untitled-1.png"
                  alt="CSR Activity" className="w-full h-full object-contain" />
                <div className="absolute inset-0 bg-gray-900/20 group-hover:bg-gray-900/10 transition-colors" />
                <div className="absolute bottom-0 left-0 right-0 bg-gray-900 text-white p-6">
                  <p className="text-base font-semibold">Community Partnership</p>
                  <p className="text-xs text-gray-400 mt-1">Strydo Technologies × JCI (NGO)</p>
                </div>
              </motion.div>
            </FadeUp>

            <FadeUp delay={0.2}>
              <div className="flex flex-col gap-6 h-full">
                <div className="bg-white border border-gray-200 p-6 flex-1 hover:border-gray-900 hover:shadow-lg transition-all duration-300">
                  <p className="text-base text-gray-600 leading-relaxed text-sm">
                    Apart from Workshops and Internships, Strydo actively participates in CSR activities, partnering with <strong className="text-gray-900">JCI (NGO)</strong> to drive community workshops, youth empowerment, and social welfare programs.
                  </p>
                  <div className="flex gap-3 mt-5 flex-wrap">
                    {['Youth Empowerment', 'Social Welfare', 'Skill Training'].map((t, i) => (
                      <span key={i} className="px-3 py-1 bg-gray-100 text-xs font-semibold text-gray-700 hover:bg-gray-900 hover:text-white transition-colors cursor-default">{t}</span>
                    ))}
                  </div>
                </div>
                
                {['https://strydoprojects.com/wp-content/uploads/2021/11/PngItem_733239-1536x853.png', 'https://strydoprojects.com/wp-content/uploads/2021/11/Logo_JCI.png'].map((src, i) => (
                  <motion.div key={i}
                    className="bg-white border border-gray-200 p-5 flex items-center justify-center hover:border-gray-900 hover:shadow-md transition-all duration-300"
                    whileHover={{ y: -3, scale: 1.03 }}>
                    <img src={src} alt={`Partner ${i + 1}`} className="h-14 w-auto object-contain" />
                  </motion.div>
                ))}
              </div>
            </FadeUp>
          </div>
        </div>
      </section>
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-16">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="h-px w-10 bg-gray-900" />
              <span className="text-xs font-semibold text-gray-900 uppercase tracking-widest">Founder's Speech</span>
              <div className="h-px w-10 bg-gray-900" />
            </div>
            <h2 className="text-4xl sm:text-5xl font-light text-gray-900">The Man Behind <span className="font-semibold">the Vision</span></h2>
          </FadeUp>
          <FadeUp delay={0.1}>
            <div className="bg-gray-900 overflow-hidden">
              <div className="grid lg:grid-cols-5">
                <div className="lg:col-span-2 relative">
                  <img src="https://strydotech.com/wp-content/uploads/2021/06/Founder-Photo-1024x576-1.jpg"
                    alt="Founder" className="w-full h-full object-cover min-h-[400px]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-gray-900/80" />
                </div>
                <div className="lg:col-span-3 p-10 lg:p-14 flex flex-col justify-center">
                  <div className="text-6xl font-light text-white/20 leading-none mb-4 select-none">"</div>
                  <p className="text-lg font-medium text-white/90 leading-relaxed mb-5 italic">
                    "A thirst for innovation and an ardent mindset to impart knowledge — that's what drives everything we do at Strydo."
                  </p>
                  <p className="text-sm text-gray-400 leading-relaxed mb-5">
                    Mr. Venkata Krishnan is a serial entrepreneur, mentor and an excellent manager. He started as a <strong className="text-white">Business Analyst</strong> and with over <strong className="text-white">10 years in Education</strong>, he has become a fountain head of innovative ideas — creating opportunities in <strong className="text-white">ML, AI, Data Science, IoT</strong> and Embedded Systems.
                  </p>
                  <p className="text-sm text-gray-400 leading-relaxed mb-8">
                    His impeccable vision has expanded Strydo to <strong className="text-white">6+ locations across India</strong>, training <strong className="text-white">10,000+ students</strong> and organizing <strong className="text-white">100+ webinars</strong> with top industry mentors.
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="h-px flex-1 bg-white/20" />
                    <div>
                      <p className="text-base font-semibold text-white">Mr. Venkata Krishnan</p>
                      <p className="text-xs text-gray-400 uppercase tracking-widest mt-0.5">Founder & CEO, Strydo Technologies</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-white/10">
                    {[['10+', 'Years Exp'], ['10K+', 'Students'], ['100+', 'Webinars']].map(([v, l], i) => (
                      <motion.div key={i} className="text-center group cursor-default" whileHover={{ y: -3 }}>
                        <div className="text-2xl font-light text-white group-hover:font-semibold transition-all">{v}</div>
                        <div className="text-xs text-gray-500 uppercase tracking-wide mt-1">{l}</div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-16">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="h-px w-10 bg-gray-900" />
              <span className="text-xs font-semibold text-gray-900 uppercase tracking-widest">Direction</span>
              <div className="h-px w-10 bg-gray-900" />
            </div>
            <h2 className="text-4xl sm:text-5xl font-light text-gray-900">Our Mission &amp; <span className="font-semibold">Vision</span></h2>
          </FadeUp>

          <div className="space-y-8">
            {[
              {
                label: '01 — Vision', icon: Target, flip: false,
                title: 'The Go-To Technology Partner',
                body: 'Strydo Technologies Pvt. Ltd. is the go-to provider for all Corporate, Institutions and Self-reliant students for complete training and developmental needs. We aspire to be a top-notch and most trustworthy training academy by providing creative learning modules tailored to specific client needs, ensuring top quality service every time.',
                color: 'bg-white',
                highlights: ['Corporate Training', 'Creative Learning Modules', 'Top Quality Service']
              },
              {
                label: '02 — Mission', icon: Rocket, flip: true,
                title: 'Leading Through Innovation',
                body: 'Strydo Technologies — being one of the leading academies — provides a unique portfolio of training modules striving to surpass competitors in quality, innovation and value. Our mission is to elevate our image and become the most trusted training academy, delivering transformative education and technology solutions nationwide.',
                color: 'bg-gray-900',
                highlights: ['Quality Innovation', 'Trusted Academy', 'Nationwide Impact']
              },
            ].map((item, i) => (
              <FadeUp key={i} delay={i * 0.15}>
                <motion.div
                  className={`${item.color} border ${i === 0 ? 'border-gray-200' : 'border-gray-800'} overflow-hidden`}
                  whileHover={{ scale: 1.005 }} transition={{ duration: 0.3 }}
                >
                  <div className={`grid lg:grid-cols-2 ${item.flip ? 'lg:flex-row-reverse' : ''}`}>
                    <div className={`p-10 lg:p-14 flex flex-col justify-center ${item.flip ? 'order-2 lg:order-1' : ''}`}>
                      <div className={`flex items-center gap-3 mb-6`}>
                        <div className={`w-12 h-12 ${i === 0 ? 'bg-gray-100' : 'bg-white/10'} flex items-center justify-center`}>
                          <item.icon className={`w-6 h-6 ${i === 0 ? 'text-gray-900' : 'text-white'}`} />
                        </div>
                        <span className={`text-xs font-semibold uppercase tracking-widest ${i === 0 ? 'text-gray-500' : 'text-gray-400'}`}>{item.label}</span>
                      </div>
                      <h3 className={`text-3xl font-light ${i === 0 ? 'text-gray-900' : 'text-white'} mb-5 leading-snug`}>{item.title}</h3>
                      <p className={`text-base ${i === 0 ? 'text-gray-600' : 'text-gray-400'} leading-relaxed`}>{item.body}</p>
                    </div>
                    <div className={`p-10 lg:p-14 ${i === 0 ? 'bg-gray-50' : 'bg-white/5'} flex flex-col justify-center ${item.flip ? 'order-1 lg:order-2' : ''}`}>
                      <div className={`text-xs font-semibold uppercase tracking-widest mb-6 ${i === 0 ? 'text-gray-500' : 'text-gray-400'}`}>Key Highlights</div>
                      <div className="space-y-4">
                        {item.highlights.map((h, j) => (
                          <motion.div key={j} className="flex items-center gap-3" whileHover={{ x: 6 }} transition={{ duration: 0.2 }}>
                            <div className={`w-2 h-2 rounded-full ${i === 0 ? 'bg-gray-900' : 'bg-white'}`} />
                            <span className={`text-base font-medium ${i === 0 ? 'text-gray-900' : 'text-white'}`}>{h}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
*/