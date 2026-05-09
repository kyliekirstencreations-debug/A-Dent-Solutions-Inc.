/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { 
  Laptop, 
  Building, 
  GraduationCap, 
  MapPin, 
  Clock, 
  Phone, 
  Mail, 
  Facebook, 
  Instagram, 
  Linkedin, 
  Menu, 
  X, 
  Star,
  CheckCircle2,
  ChevronRight,
  TrendingUp,
  Users,
  Award
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const SectionHeading = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="text-center mb-16"
  >
    <h2 className="text-3xl md:text-4xl font-bold text-[#041545] mb-4">{title}</h2>
    {subtitle && <p className="text-slate-600 max-w-2xl mx-auto">{subtitle}</p>}
    <div className="w-20 h-1.5 bg-[#ff751f] mx-auto mt-6 rounded-full" />
  </motion.div>
);

const Logo = ({ variant = 'default', className = '' }: { variant?: 'default' | 'white', className?: string }) => {
  const isWhite = variant === 'white';
  const blue = isWhite ? '#FFFFFF' : '#041545';
  const orange = '#ff751f';
  const gray = isWhite ? '#F5F5F5' : '#64748b';

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg width="40" height="40" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
        <rect x="10" y="10" width="35" height="35" rx="6" fill="#F0A500" /> {/* Yellow/Gold */}
        <rect x="55" y="10" width="35" height="35" rx="6" fill="#00A3C4" /> {/* Teal/Blue */}
        <rect x="10" y="55" width="35" height="35" rx="6" fill={blue} />    {/* Navy/White */}
        <rect x="55" y="55" width="35" height="35" rx="6" fill={orange} />  {/* Orange */}
        <path d="M72.5 20V35M65 27.5H80" stroke="white" strokeWidth="6" strokeLinecap="round" />
      </svg>
      <div className="flex flex-col leading-tight">
        <div className="flex items-center text-xl md:text-2xl font-bold font-display">
          <span style={{ color: blue }}>A+</span>
          <span style={{ color: orange }}>Dent</span>
          <span style={{ color: blue, marginLeft: '2px' }}>Solutions</span>
        </div>
        <span className="text-[8px] md:text-[9px] font-medium tracking-wider uppercase opacity-80" style={{ color: gray }}>
          Where Ideas Work, Grow, and Thrive
        </span>
      </div>
    </div>
  );
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Services', href: '#services' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <div className="min-h-screen">
      {/* Top Announcement Bar */}
      <div className="bg-[#041545] text-white py-2 px-4 text-center text-sm font-medium">
        🎉 Special Promo: • Barkada Package (4 pax) — ₱3,499 Whole Day (MOST POPULAR)
      </div>

      {/* Navigation */}
      <nav className={`fixed top-9 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md border-b border-slate-100 py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <a href="#">
              <Logo />
            </a>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-slate-700 hover:text-[#ff751f] font-medium transition-colors"
              >
                {link.name}
              </a>
            ))}
            <button className="bg-[#ff751f] text-white px-6 py-2.5 rounded-full font-bold hover:shadow-lg hover:shadow-[#ff751f]/30 transition-all">
              Book a Space
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-[#041545]" onClick={() => setIsMenuOpen(true)}>
            <Menu size={28} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-white flex flex-col p-6"
          >
            <div className="flex justify-between items-center mb-12">
              <Logo />
              <button onClick={() => setIsMenuOpen(false)}>
                <X size={32} className="text-[#041545]" />
              </button>
            </div>
            <div className="flex flex-col gap-6 text-center">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsMenuOpen(false)}
                  className="text-2xl font-bold text-slate-800 hover:text-[#ff751f]"
                >
                  {link.name}
                </a>
              ))}
              <div className="mt-8 pt-8 border-t border-slate-100">
                <p className="text-slate-500 mb-4 font-semibold italic">Co-working Pricelist</p>
                <button className="w-full bg-[#ff751f] text-white py-4 rounded-xl font-bold text-xl">
                  Book a Space Now
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        {/* Hero Background */}
        <div className="absolute inset-0 z-0">
          <img 
            src="input_file_1.png" 
            alt="A+Dent Solutions Professional Space" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#041545]/75 backdrop-blur-[1px]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 bg-[#ff751f]/20 border border-[#ff751f]/30 text-[#ff751f] rounded-full text-sm font-bold mb-6">
              #1 PREMIER HUB IN ALABANG
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-[1.1]">
              Your Professional Space for <span className="text-[#ff751f]">Every Ambition</span>
            </h1>
            <p className="text-xl text-slate-200 mb-10 max-w-lg leading-relaxed">
              Co-working desks, private meeting rooms, and skill-building workshops — all under one roof in the Philippines.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-[#F0A500] hover:bg-[#D4920A] text-[#041545] px-8 py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2">
                Explore Our Spaces <ChevronRight size={20} />
              </button>
              <button className="border-2 border-white/30 text-white hover:bg-white/10 px-8 py-4 rounded-xl font-bold text-lg transition-all">
                View Training Programs
              </button>
            </div>
          </motion.div>

          {/* Stat Bar (Desktop Position) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:grid grid-cols-1 gap-6"
          >
            {[
              { label: 'Active Members', value: '200+', icon: <Users size={24} /> },
              { label: 'Training Programs', value: '15+', icon: <GraduationCap size={24} /> },
              { label: 'Satisfaction Rating', value: '5-Star', icon: <Star size={24} /> }
            ].map((stat) => (
              <div key={stat.label} className="bg-white/10 backdrop-blur-md border border-white/10 p-6 rounded-2xl flex items-center gap-6">
                <div className="w-14 h-14 bg-[#ff751f] text-white rounded-xl flex items-center justify-center shadow-lg shadow-[#ff751f]/20">
                  {stat.icon}
                </div>
                <div>
                  <p className="text-3xl font-bold text-white">{stat.value}</p>
                  <p className="text-slate-300 font-medium uppercase tracking-wider text-xs">{stat.label}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <SectionHeading 
            title="Everything You Need to Work Smarter" 
            subtitle="Premium amenities designed to boost your productivity. Whether you're a lone wolf or part of a growing pack, we have the right fit for you."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Co-Working Space Card */}
            <motion.div 
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 transition-all hover:shadow-2xl group"
            >
              <div className="w-16 h-16 bg-[#041545]/5 text-[#041545] rounded-2xl flex items-center justify-center mb-8 group-hover:bg-[#041545] group-hover:text-white transition-colors">
                <Laptop size={32} />
              </div>
              <h3 className="text-2xl font-bold text-[#041545] mb-4">Co-Working Space</h3>
              <ul className="space-y-3 mb-8 text-slate-600">
                {['High-speed WiFi', '24/7 access available', 'Printing facilities', 'Lounge area', 'Dedicated & Hot desks'].map(f => (
                  <li key={f} className="flex items-center gap-3">
                    <CheckCircle2 size={18} className="text-[#ff751f]" /> {f}
                  </li>
                ))}
              </ul>
              <button className="w-full bg-[#041545] text-white py-3 rounded-xl font-bold hover:bg-[#041545]/90 transition-colors">
                Get a Hot Desk
              </button>
            </motion.div>

            {/* Space & Room Rental Card */}
            <motion.div 
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 transition-all hover:shadow-2xl group relative"
            >
              <div className="absolute -top-4 right-8 bg-[#ff751f] text-white text-[10px] font-bold px-3 py-1 rounded-full tracking-widest uppercase shadow-lg">
                Popular
              </div>
              <div className="w-16 h-16 bg-[#041545]/5 text-[#041545] rounded-2xl flex items-center justify-center mb-8 group-hover:bg-[#041545] group-hover:text-white transition-colors">
                <Building size={32} />
              </div>
              <h3 className="text-2xl font-bold text-[#041545] mb-4">Space & Room Rental</h3>
              <ul className="space-y-3 mb-8 text-slate-600">
                {['Rooms for 2–20 pax', 'Event halls for SMEs', 'Flexible rental rates', 'AV & Catering support', 'Professional reception'].map(f => (
                  <li key={f} className="flex items-center gap-3">
                    <CheckCircle2 size={18} className="text-[#ff751f]" /> {f}
                  </li>
                ))}
              </ul>
              <button className="w-full bg-[#041545] text-white py-3 rounded-xl font-bold hover:bg-[#041545]/90 transition-colors">
                Reserve a Room
              </button>
            </motion.div>

            {/* Training & Workshops Card */}
            <motion.div 
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 transition-all hover:shadow-2xl group"
            >
              <div className="w-16 h-16 bg-[#041545]/5 text-[#041545] rounded-2xl flex items-center justify-center mb-8 group-hover:bg-[#041545] group-hover:text-white transition-colors">
                <GraduationCap size={32} />
              </div>
              <h3 className="text-2xl font-bold text-[#041545] mb-4">Training & Workshops</h3>
              <ul className="space-y-3 mb-8 text-slate-600">
                {['Digital Dentistry skills', 'Tech & Business bootcamps', 'Leadership training', 'Certification courses', 'Expert industry mentors'].map(f => (
                  <li key={f} className="flex items-center gap-3">
                    <CheckCircle2 size={18} className="text-[#ff751f]" /> {f}
                  </li>
                ))}
              </ul>
              <button className="w-full bg-[#041545] text-white py-3 rounded-xl font-bold hover:bg-[#041545]/90 transition-colors">
                See All Programs
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="why-us" className="py-24 bg-[#041545] text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#ff751f]/5 rounded-full blur-3xl -mr-48 -mt-48" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#ff751f]/5 rounded-full blur-3xl -ml-48 -mb-48" />
        
        <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-8">Built for People Who <span className="text-[#ff751f]">Mean Business</span></h2>
              <p className="text-slate-400 text-lg mb-12 max-w-xl">
                We're more than just four walls and a desk. A+Dent Solutions is a thriving ecosystem designed to help you reach your maximum potential.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {[
                  { title: 'Prime Location', desc: '4th Level, Festival Mall, Alabang — the heart of progress.', icon: <MapPin /> },
                  { title: 'Affordable Rates', desc: 'Student-friendly and corporate-ready flexible packages.', icon: <TrendingUp /> },
                  { title: 'Expert Trainers', desc: 'Industry veterans bringing real-world insights to you.', icon: <Award /> },
                  { title: 'Vibrant Community', desc: 'Collaborate with like-minded professionals every day.', icon: <Users /> }
                ].map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="w-12 h-12 shrink-0 bg-[#ff751f]/10 text-[#ff751f] rounded-xl flex items-center justify-center">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-xl mb-2">{item.title}</h4>
                      <p className="text-slate-400 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-square bg-slate-800 rounded-3xl overflow-hidden shadow-2xl rotate-2">
                <img 
                  src="https://images.unsplash.com/photo-1522071823991-b9671f9d7f1f?auto=format&fit=crop&q=80&w=1000" 
                  alt="Community Networking" 
                  className="w-full h-full object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#041545] to-transparent" />
              </div>
              {/* Floating Decoration */}
              <motion.div 
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-8 -left-8 bg-[#ff751f] p-6 rounded-2xl shadow-xl shadow-[#ff751f]/20 max-w-[200px]"
              >
                <p className="text-xs uppercase tracking-widest font-bold mb-1 opacity-80">Next Workshop</p>
                <p className="font-bold">Digital Dentistry Jumpstart</p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <SectionHeading 
            title="Transparent Pricing. No Surprises." 
            subtitle="Focus on your work while we handle the rest. No hidden fees, no long contracts required."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Student Card */}
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200">
              <div className="text-[#041545]/60 font-bold text-sm tracking-widest uppercase mb-4">Student Rates</div>
              <p className="text-slate-500 mb-8 text-sm">Valid school ID required</p>
              <div className="space-y-4 mb-10">
                {[
                  { h: '1 Hour', p: '₱119' },
                  { h: '2 Hours', p: '₱229' },
                  { h: '3 Hours', p: '₱329' },
                  { h: 'Whole Day', p: '₱849' }
                ].map(item => (
                  <div key={item.h} className="flex justify-between items-center py-3 border-b border-slate-200 last:border-0">
                    <span className="font-medium text-slate-700">{item.h}</span>
                    <span className="text-xl font-bold text-[#041545]">{item.p}</span>
                  </div>
                ))}
              </div>
              <button className="w-full py-4 border-2 border-[#041545] text-[#041545] rounded-xl font-bold hover:bg-[#041545] hover:text-white transition-all">
                Book as Student
              </button>
            </div>

            {/* Regular Card */}
            <div className="bg-slate-900 p-8 rounded-3xl border-4 border-[#ff751f] relative text-white md:scale-105 shadow-2xl z-10">
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-[#ff751f] text-white px-6 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase whitespace-nowrap">
                Most Popular
              </div>
              <div className="text-[#ff751f] font-bold text-sm tracking-widest uppercase mb-4">Regular Rates</div>
              <p className="text-slate-400 mb-8 text-sm">Elevate your daily productivity</p>
              <div className="space-y-4 mb-10">
                {[
                  { h: '1 Hour', p: '₱149' },
                  { h: '2 Hours', p: '₱279' },
                  { h: '3 Hours', p: '₱399' },
                  { h: 'Whole Day', p: '₱999' }
                ].map(item => (
                  <div key={item.h} className="flex justify-between items-center py-3 border-b border-white/10 last:border-0">
                    <span className="font-medium text-slate-200">{item.h}</span>
                    <span className="text-xl font-bold text-white">{item.p}</span>
                  </div>
                ))}
              </div>
              <button className="w-full py-4 bg-[#F0A500] text-[#041545] rounded-xl font-bold hover:shadow-lg hover:shadow-[#F0A500]/20 transition-all">
                Get This Pass
              </button>
            </div>

            {/* Monthly Pass Card */}
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200">
              <div className="text-[#041545]/60 font-bold text-sm tracking-widest uppercase mb-4">Monthly Flex Pass</div>
              <p className="text-slate-500 mb-8 text-sm">Best value for regular users</p>
              <div className="space-y-6 mb-10">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="font-bold text-[#041545]">Lite Pass</span>
                    <span className="font-bold text-[#ff751f]">₱4,499</span>
                  </div>
                  <p className="text-xs text-slate-500">10 visits (up to 4 hours each)</p>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="font-bold text-[#041545]">Standard Pass</span>
                    <span className="font-bold text-[#ff751f]">₱9,699</span>
                  </div>
                  <p className="text-xs text-slate-500">20 visits (up to 4 hours each)</p>
                </div>
                <div className="pt-4 border-t border-slate-200">
                  <p className="text-sm font-semibold text-[#041545] mb-2 italic">🚀 Promo Offer</p>
                  <p className="text-sm font-bold">Barkada Package (4 pax)</p>
                  <p className="text-2xl font-bold text-[#ff751f]">₱3,499 <span className="text-xs text-slate-400 font-normal">/ Whole Day</span></p>
                </div>
              </div>
              <button className="w-full py-4 border-2 border-[#041545] text-[#041545] rounded-xl font-bold hover:bg-[#041545] hover:text-white transition-all">
                Inquire Monthly
              </button>
            </div>
          </div>

          <p className="text-center mt-12 text-slate-500">
            Need a custom corporate package? <a href="#contact" className="text-[#ff751f] font-bold hover:underline">Contact us →</a>
          </p>
        </div>
      </section>

      {/* Training Programs Highlight */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold mb-4">Master New Skills</h2>
              <p className="text-slate-400 max-w-xl text-lg">Industry-leading workshops focused on Digital Dentistry and modern professional skills.</p>
            </div>
            <button className="text-[#ff751f] font-bold flex items-center gap-2 group">
              See All Programs <ChevronRight className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { 
                title: 'Management of Third Molars Workshop', 
                img: 'input_file_9.png',
                desc: 'A Course for General Dental Practitioners featuring Hands-on Surgery.',
                badges: ['Save the Date', 'Limited Slots']
              },
              { 
                title: 'Digital Dentistry Jumpstart', 
                img: 'input_file_8.png',
                desc: 'Step into the future of dentistry with real-world digital workflows you can apply immediately.',
                badges: ['Featured', 'Clinically Focused']
              }
            ].map((course) => (
              <div key={course.title} className="bg-white/5 border border-white/10 rounded-[40px] overflow-hidden group hover:bg-white/10 transition-all flex flex-col">
                <div className="aspect-[4/5] md:aspect-[16/9] w-full overflow-hidden">
                  <img src={course.img} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-10 flex flex-col flex-grow">
                  <div className="flex gap-3 mb-6">
                    {course.badges.map(b => (
                      <span key={b} className="px-3 py-1 bg-[#ff751f] text-white text-[10px] uppercase font-bold tracking-widest rounded-full">{b}</span>
                    ))}
                  </div>
                  <h3 className="text-2xl font-bold mb-4 group-hover:text-[#ff751f] transition-colors">{course.title}</h3>
                  <p className="text-slate-400 mb-8 flex-grow">{course.desc}</p>
                  <button className="bg-white text-[#041545] px-8 py-4 rounded-2xl font-bold hover:bg-[#ff751f] hover:text-white transition-all w-fit">
                    Enroll Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <SectionHeading title="What Our Members Are Saying" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                name: 'Marco S.', 
                role: 'Freelance Graphic Designer', 
                text: 'The WiFi is incredibly stable and the environment is just right. I moved my home office here and my productivity doubled.',
                initials: 'MS'
              },
              { 
                name: 'Elena R.', 
                role: 'SME Founder', 
                text: 'We hosted our team planning here. The private meeting room was perfect, and the staff coordinated the catering seamlessly.',
                initials: 'ER'
              },
              { 
                name: 'Dr. James T.', 
                role: 'Training Participant', 
                text: 'The Digital Dentistry workshop was game-changing. High-end facilities and mentors who actually know their stuff.',
                initials: 'JT'
              }
            ].map(t => (
              <div key={t.name} className="bg-white p-8 rounded-3xl shadow-sm border-l-4 border-[#ff751f]">
                <div className="flex gap-1 mb-6 text-[#F0A500]">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-slate-700 italic mb-8 text-lg">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#041545] text-white rounded-full flex items-center justify-center font-bold">
                    {t.initials}
                  </div>
                  <div>
                    <p className="font-bold text-[#041545] leading-none mb-1">{t.name}</p>
                    <p className="text-xs text-slate-500 font-medium">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <SectionHeading title="Inside A+Dent Solutions" />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              { l: 'Co-working Area', img: 'input_file_3.png' },
              { l: 'Executive Meeting Room', img: 'input_file_1.png' },
              { l: 'Training Facility', img: 'input_file_0.png' },
              { l: 'U-Type Meeting Setup', img: 'input_file_6.png' },
              { l: 'Lounge & Collaborative Area', img: 'input_file_4.png' },
              { l: 'Modern Hub Layout', img: 'input_file_5.png' }
            ].map(item => (
              <div key={item.l} className="group relative aspect-[4/3] rounded-3xl overflow-hidden cursor-pointer">
                <img src={item.img} alt={item.l} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#041545]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <span className="font-bold text-white uppercase tracking-widest text-xs">{item.l}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-[#041545] text-white relative">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="bg-slate-900 rounded-[60px] p-8 md:p-16 grid grid-cols-1 lg:grid-cols-2 gap-20 border border-white/5 shadow-2xl">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-8">Ready to Get Started?</h2>
              <p className="text-slate-400 text-lg mb-12">Visit us at Muntinlupa City or send us a message to reserve your spot today.</p>
              
              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center shrink-0 border border-white/10">
                    <Phone className="text-[#ff751f]" size={24} />
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">Phone</p>
                    <p className="text-xl font-bold">+63 927 502 1592</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center shrink-0 border border-white/10">
                    <Mail className="text-[#ff751f]" size={24} />
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">Email</p>
                    <p className="text-xl font-bold">apdentsolutions@gmail.com</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center shrink-0 border border-white/10">
                    <MapPin className="text-[#ff751f]" size={24} />
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">Address</p>
                    <p className="text-lg font-bold leading-tight">4th Level, Festival Mall, Alabang.<br />Muntinlupa City</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center shrink-0 border border-white/10">
                    <Clock className="text-[#ff751f]" size={24} />
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">Hours</p>
                    <p className="text-xl font-bold">Mon–Sat, 9:00 AM – 7:00 PM</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 mt-12">
                {[Facebook, Instagram, Linkedin].map((Icon, i) => (
                  <a key={i} href="#" className="w-12 h-12 bg-white/5 hover:bg-[#ff751f] rounded-full flex items-center justify-center transition-all border border-white/10">
                    <Icon size={20} />
                  </a>
                ))}
              </div>
            </div>

            <div className="bg-white p-10 rounded-[40px]">
              <h4 className="text-2xl font-bold text-[#041545] mb-8">Send an Inquiry</h4>
              <form className="space-y-4" onSubmit={e => e.preventDefault()}>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 block">Full Name</label>
                    <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-[#ff751f]" placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 block">Phone</label>
                    <input type="tel" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-[#ff751f]" placeholder="+63 XXX..." />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 block">Email Address</label>
                  <input type="email" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-[#ff751f]" placeholder="john@example.com" />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 block">Interested In</label>
                  <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-[#ff751f]">
                    <option>Co-Working</option>
                    <option>Room Rental</option>
                    <option>Training Programs</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 block">Message</label>
                  <textarea rows={4} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-[#ff751f]" placeholder="How can we help you?" />
                </div>
                <button className="w-full bg-[#ff751f] text-white py-4 rounded-xl font-bold text-lg hover:shadow-xl hover:shadow-[#ff751f]/20 transition-all mt-4">
                  Send Inquiry
                </button>
                <p className="text-center text-slate-400 text-xs mt-4">We respond within 24 hours.</p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <a href="#" className="mb-8 block">
                <Logo variant="white" />
              </a>
              <p className="text-slate-500 max-w-sm text-lg leading-relaxed mb-8">
                Where Ideas Work, Grow, and Thrive. The premier hub for freelancers, startups, and dental professionals in Alabang.
              </p>
              <div className="flex gap-4">
                {[Facebook, Instagram, Linkedin].map((Icon, i) => (
                  <a key={i} href="#" className="w-10 h-10 bg-slate-100 text-slate-400 hover:text-[#ff751f] rounded-full flex items-center justify-center transition-all">
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>
            
            <div>
              <h5 className="font-bold text-[#041545] mb-6">Quick Links</h5>
              <ul className="space-y-4 text-slate-500">
                <li><a href="#services" className="hover:text-[#ff751f]">Services</a></li>
                <li><a href="#pricing" className="hover:text-[#ff751f]">Pricing</a></li>
                <li><a href="#training" className="hover:text-[#ff751f]">Training</a></li>
                <li><a href="#" className="hover:text-[#ff751f]">FAQ</a></li>
              </ul>
            </div>
            
            <div>
              <h5 className="font-bold text-[#041545] mb-6">Legal</h5>
              <ul className="space-y-4 text-slate-500">
                <li><a href="#" className="hover:text-[#ff751f]">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-[#ff751f]">Terms of Service</a></li>
                <li><a href="#" className="hover:text-[#ff751f]">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-400 text-sm">
            <p>© 2025 A+Dent Solutions. All rights reserved.</p>
            <div className="flex gap-8 text-xs">
              <span>Made with ❤️ in Alabang</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Elements */}
      <button className="fixed bottom-8 right-8 z-[100] bg-[#F0A500] text-[#041545] font-bold px-6 py-4 rounded-full shadow-2xl flex items-center gap-2 hover:scale-105 transition-transform active:scale-95">
        <Clock size={20} /> Book Now
      </button>

      <div className="fixed bottom-0 left-0 right-0 z-[90] md:hidden bg-white/90 backdrop-blur-md border-t border-slate-100 p-4 flex items-center justify-between shadow-2xl translate-y-0">
        <div className="flex flex-col">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Starts at</span>
          <span className="font-bold text-[#041545] text-xl">₱999<span className="text-xs text-slate-400 font-normal">/day</span></span>
        </div>
        <button className="bg-[#ff751f] text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-[#ff751f]/20">
          Book Space
        </button>
      </div>
    </div>
  );
}
