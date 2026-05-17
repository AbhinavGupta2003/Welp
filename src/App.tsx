/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Leaf, Droplets, Sparkles, CheckCircle2, Instagram, Twitter, Facebook, ArrowRight, Mail, User } from 'lucide-react';

// Use the generated image paths. I'll use the ones provided in the tool output.
// Since the path contains a timestamp, I'll need to be careful. 
// A better way is to use a relative path if I know it, but I'll use the ones I just got.
const HERO_IMAGE = "/src/assets/images/welp_hero_1779037642595.png";
const BG_IMAGE = "/src/assets/images/welp_herb_bg_1779037663548.png";

export default function App() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      setIsSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-brand-bg text-brand-text flex items-center justify-center p-6 font-sans relative overflow-hidden">
        {/* Background blobs for success page too */}
        <div className="absolute top-[-100px] left-[-100px] w-[400px] h-[400px] bg-brand-muted rounded-full blur-3xl opacity-60"></div>
        <div className="absolute bottom-[-150px] right-[-50px] w-[500px] h-[500px] bg-brand-accent rounded-full blur-3xl opacity-20"></div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full text-center space-y-8 bg-white p-12 rounded-[40px] border border-brand-muted shadow-2xl shadow-brand-primary/10 backdrop-blur-xl relative z-10"
        >
          <div className="flex justify-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", damping: 10, stiffness: 100, delay: 0.2 }}
            >
              <CheckCircle2 className="w-20 h-20 text-brand-primary" />
            </motion.div>
          </div>
          
          <div className="space-y-4">
            <h1 className="text-4xl font-bold tracking-tight text-brand-dark">You have officially became a WELPER</h1>
            <p className="text-brand-secondary text-lg leading-relaxed">
              You are now part of exclusive pool of First Buyers and will be able to purchase our product with discounts.
            </p>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsSubmitted(false)}
            className="px-8 py-3 bg-brand-primary text-white font-bold rounded-full hover:bg-brand-dark transition-colors shadow-lg shadow-brand-primary/30"
          >
            Back to Home
          </motion.button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-bg text-brand-text selection:bg-brand-muted selection:text-brand-primary font-sans relative overflow-hidden">
      {/* Theme Background Blobs */}
      <div className="absolute top-[-100px] left-[-100px] w-[400px] h-[400px] bg-brand-muted rounded-full blur-3xl opacity-60 pointer-events-none"></div>
      <div className="absolute bottom-[-150px] right-[-50px] w-[500px] h-[500px] bg-brand-accent rounded-full blur-3xl opacity-20 pointer-events-none"></div>

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-white/80 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-16 flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2"
          >
            <div className="w-10 h-10 bg-brand-primary rounded-full flex items-center justify-center">
              <div className="w-4 h-4 bg-brand-bg rounded-sm rotate-45"></div>
            </div>
            <span className="text-2xl font-bold tracking-tight text-brand-primary">welp.</span>
          </motion.div>
          
          <div className="hidden md:flex items-center gap-10 text-sm font-medium uppercase tracking-widest text-brand-secondary">
            <a href="#about" className="hover:text-brand-primary transition-colors">The Soda</a>
            <a href="#join" className="hover:text-brand-primary transition-colors">Join Us</a>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2 bg-brand-primary text-white rounded-full text-xs font-bold uppercase tracking-widest shadow-lg shadow-brand-primary/20"
            >
              Mission
            </motion.button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-48 md:pt-56 overflow-hidden px-16">
        <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="inline-block px-4 py-1.5 bg-brand-muted text-brand-primary rounded-full text-xs font-bold uppercase tracking-tighter">
              Refreshing the Urban Youth
            </div>
            
            <h1 className="text-7xl md:text-8xl font-serif text-brand-dark leading-[0.9] italic">
              Naturally <br />
              <span className="not-italic font-sans font-black text-brand-primary">Bubbly.</span>
            </h1>
            
            <div className="max-w-md space-y-4">
              <p className="text-lg text-brand-secondary opacity-90 leading-relaxed font-sans">
                Experience the perfect balance of natural herbs and crisp carbonation. India's favorite healthy alternative to sugary drinks.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-brand-primary text-white rounded-full font-bold shadow-xl shadow-brand-primary/30 flex items-center gap-2"
              >
                Be our first WELPER! <ArrowRight className="w-4 h-4" />
              </motion.button>
              
              <div className="flex items-center gap-4">
                <div className="flex -space-x-3">
                  <div className="w-10 h-10 rounded-full border-2 border-brand-bg bg-brand-accent"></div>
                  <div className="w-10 h-10 rounded-full border-2 border-brand-bg bg-[#789B74]"></div>
                  <div className="w-10 h-10 rounded-full border-2 border-brand-bg bg-brand-primary"></div>
                </div>
                <div className="text-[10px] uppercase font-bold tracking-widest text-brand-accent">
                  Join 2,400+ First Welpers
                </div>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >
            <div className="absolute inset-0 bg-brand-accent/20 blur-3xl rounded-full scale-110"></div>
            <img 
              src={HERO_IMAGE} 
              alt="Welp Herbal Soda" 
              className="relative z-10 w-full h-auto drop-shadow-[0_35px_35px_rgba(0,0,0,0.3)]"
              referrerPolicy="no-referrer"
            />
            {/* Theme elements - matching footer style blobs */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-brand-muted rounded-full opacity-30 animate-pulse pointer-events-none"></div>
          </motion.div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-32 bg-white relative overflow-hidden px-16">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
          <div className="order-2 md:order-1 relative">
            <div className="absolute -left-20 top-0 w-64 h-64 bg-brand-muted rounded-full blur-3xl opacity-40"></div>
            <div className="grid grid-cols-2 gap-6 relative z-10 w-full">
              <div className="space-y-6">
                <div className="h-64 rounded-[40px] bg-brand-muted flex flex-col items-center justify-center p-8 border border-brand-muted text-center">
                   <Sparkles className="w-12 h-12 text-brand-primary mb-4" />
                   <p className="text-2xl font-black text-brand-primary uppercase tracking-tighter">Guilt Free</p>
                </div>
                <motion.div 
                  whileHover={{ y: -5 }}
                  className="h-44 rounded-[40px] bg-brand-primary flex items-center justify-center p-8 text-white font-bold text-2xl shadow-xl shadow-brand-primary/20 text-center"
                >
                  Refreshing Soda
                </motion.div>
              </div>
              <div className="space-y-6 pt-12">
                <motion.div 
                  whileHover={{ y: -5 }}
                  className="h-44 rounded-[40px] bg-brand-dark flex items-center justify-center p-8 text-white font-bold text-2xl shadow-xl shadow-brand-dark/20 text-center"
                >
                  100% Natural
                </motion.div>
                 <div className="h-64 rounded-[40px] bg-brand-muted flex flex-col items-center justify-center p-8 border border-brand-muted text-center">
                   <Leaf className="w-12 h-12 text-brand-primary mb-4" />
                   <p className="text-2xl font-black text-brand-primary uppercase tracking-tighter">Purely Herbal</p>
                </div>
              </div>
            </div>
          </div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8 order-1 md:order-2"
          >
            <h2 className="text-6xl font-serif text-brand-dark italic leading-tight">
              Crafted for the <br />
              <span className="not-italic font-sans font-black text-brand-primary">Conscious.</span>
            </h2>
            <div className="space-y-6">
              <p className="text-lg text-brand-secondary leading-relaxed opacity-90">
                "We are a passionate team dedicated to crafting the finest <span className="font-semibold text-brand-primary">herbal sodas</span> and providing Indian youth a refreshing yet healthy alternative to traditional sugary drinks, using only natural ingredients and carbonation processes."
              </p>
              <p className="text-sm text-brand-secondary leading-relaxed border-l-2 border-brand-accent pl-6">
                Our aim is to provide Urban youth with a delightful and guilt-free beverage option, promoting wellness and natural goodness in every sip.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-brand-muted">
              <div>
                <p className="text-3xl font-black text-brand-dark italic">0%</p>
                <p className="text-[10px] text-brand-accent font-bold uppercase tracking-widest">Added Sugar</p>
              </div>
              <div>
                <p className="text-3xl font-black text-brand-dark italic">ALL</p>
                <p className="text-[10px] text-brand-accent font-bold uppercase tracking-widest">Natural</p>
              </div>
              <div>
                <p className="text-3xl font-black text-brand-dark italic">YES</p>
                <p className="text-[10px] text-brand-accent font-bold uppercase tracking-widest">Healthy</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Lead Capture Section */}
      <section id="join" className="py-32 relative px-16">
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row gap-12 items-center">
          <div className="w-full md:w-1/2 space-y-6 text-center md:text-left">
             <h2 className="text-5xl md:text-7xl font-serif text-brand-dark italic leading-[0.9]">
              Start your <br />
              <span className="not-italic font-sans font-black text-brand-primary uppercase">Wellness.</span>
            </h2>
            <p className="text-lg text-brand-secondary opacity-80 max-w-md mx-auto md:mx-0">
               Join our exclusive early access pool and be the first to taste the herbal revolution.
            </p>
          </div>

          <div className="w-full md:w-1/2">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-10 md:p-14 rounded-[40px] shadow-2xl shadow-brand-primary/10 border border-brand-muted relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-bg rounded-bl-[100px] z-0 opacity-50"></div>
              
              <div className="relative z-10 space-y-8">
                <div>
                  <h2 className="text-3xl font-bold text-brand-dark mb-2">Be our first <span className="text-brand-primary uppercase tracking-tighter">Welper!</span></h2>
                  <p className="text-sm text-brand-secondary">Exclusive early access & first-batch discounts for the herbal revolution.</p>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="text-[10px] uppercase tracking-widest font-bold text-brand-accent block mb-2 px-1">Full Name</label>
                    <div className="relative group">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-accent group-focus-within:text-brand-primary transition-colors" />
                      <input 
                        type="text" 
                        placeholder="Arjun Sharma" 
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full pl-12 pr-6 py-4 bg-[#F9FAF8] border border-brand-muted rounded-2xl focus:outline-none focus:border-brand-primary transition-all text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] uppercase tracking-widest font-bold text-brand-accent block mb-2 px-1">Email Address</label>
                    <div className="relative group">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-accent group-focus-within:text-brand-primary transition-colors" />
                      <input 
                        type="email" 
                        placeholder="arjun@welp.in" 
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full pl-12 pr-6 py-4 bg-[#F9FAF8] border border-brand-muted rounded-2xl focus:outline-none focus:border-brand-primary transition-all text-sm"
                      />
                    </div>
                  </div>
                  <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full py-5 bg-brand-primary text-white rounded-2xl font-bold text-sm uppercase tracking-widest shadow-xl shadow-brand-primary/30 hover:bg-brand-dark transition-all flex items-center justify-center gap-3"
                  >
                    Join the Tribe <ArrowRight className="w-5 h-5" />
                  </motion.button>
                </form>

                <div className="pt-8 border-t border-brand-bg flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-brand-accent animate-pulse"></div>
                  <p className="text-[10px] uppercase font-bold tracking-widest text-brand-accent">Official Welper Status Pending</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full flex flex-col md:flex-row items-center justify-between px-16 py-12 border-t border-brand-muted bg-white/50 backdrop-blur-sm z-10 gap-8">
        <div className="flex flex-col md:flex-row gap-8 items-center">
          <div className="text-center md:text-left">
            <p className="text-[10px] uppercase tracking-widest font-bold text-brand-accent">Contact Us</p>
            <a href="mailto:welpdrinks.desk@gmail.com" className="text-xs font-serif italic text-brand-dark hover:text-brand-primary transition-colors">
              welpdrinks.desk@gmail.com
            </a>
          </div>
          <div className="w-[1px] h-8 bg-brand-muted hidden md:block"></div>
          <div className="text-center md:text-left">
            <p className="text-[10px] uppercase tracking-widest font-bold text-brand-accent">Follow the Bubble</p>
            <div className="flex gap-4 mt-2">
              <a 
                href="https://www.instagram.com/welpdrinks.global?igsh=enZ2ZzZvZ3lia3Bp" 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 rounded-full border border-brand-muted flex items-center justify-center text-brand-primary hover:bg-brand-primary hover:text-white transition-all shadow-sm"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href="#" 
                className="w-8 h-8 rounded-full border border-brand-muted flex items-center justify-center text-brand-primary hover:bg-brand-primary hover:text-white transition-all shadow-sm"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center md:items-end gap-2">
          <p className="text-[10px] text-brand-accent font-bold uppercase tracking-widest">
            © 2026 Welp. Natural Drinks
          </p>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-brand-primary rounded-full flex items-center justify-center">
              <div className="w-2 h-2 bg-brand-bg rounded-sm rotate-45"></div>
            </div>
            <span className="text-sm font-bold tracking-tight text-brand-primary">welp.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}


