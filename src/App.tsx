import { motion } from 'framer-motion';
import { Building2, Home, Key, HeartHandshake, Clock, Languages, MapPin, Star, Phone, Mail, Menu, X } from 'lucide-react';
import { useState, ReactNode } from 'react';

const Section = ({ children, className = '', id = '' }: { children: ReactNode, className?: string, id?: string }) => (
  <section id={id} className={`py-20 px-6 md:px-12 lg:px-24 ${className}`}>
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className="max-w-7xl mx-auto"
    >
      {children}
    </motion.div>
  </section>
);

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="font-sans text-[#F8F9FA] bg-brand-charcoal min-h-screen relative">
      <div className="fixed inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #C9A84C 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
      {/* Navigation */}
      <nav id="header-nav" className="fixed w-full z-50 bg-brand-charcoal/90 backdrop-blur-md text-[#F8F9FA] border-b border-brand-gold/20">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center h-20">
          <div className="flex flex-col">
            <span className="text-xl md:text-2xl font-bold tracking-tight text-brand-gold uppercase">Realty Artes</span>
            <span className="text-[10px] md:text-xs tracking-[0.2em] font-medium opacity-80 uppercase">아르테스 부동산 | BNSK Real Estate Group</span>
          </div>
          
          <div className="hidden md:flex gap-8 items-center text-sm font-medium uppercase tracking-wider">
            <a href="#services" className="hover:text-brand-gold transition-colors">Services</a>
            <a href="#why-us" className="hover:text-brand-gold transition-colors">Why Us</a>
            <a href="#agents" className="hover:text-brand-gold transition-colors">Agents</a>
            <a href="#contact" className="bg-brand-gold text-brand-charcoal px-4 py-2 rounded-sm hover:bg-brand-gold-hover transition-colors font-bold">
              Contact Us / 문의하기
            </a>
          </div>

          <button id="mobile-menu-btn" className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        
        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div id="mobile-menu" className="md:hidden bg-[#1A1A2E] px-6 py-4 border-t border-brand-gold/20 flex flex-col gap-4 uppercase tracking-wider text-sm font-medium">
            <a href="#services" onClick={() => setIsMobileMenuOpen(false)} className="text-[#F8F9FA]">Services</a>
            <a href="#why-us" onClick={() => setIsMobileMenuOpen(false)} className="text-[#F8F9FA]">Why Us</a>
            <a href="#agents" onClick={() => setIsMobileMenuOpen(false)} className="text-[#F8F9FA]">Agents</a>
            <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="bg-brand-gold text-brand-charcoal px-4 py-2 text-center rounded-sm font-bold">Contact Us / 문의하기</a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#F8F9FA] leading-[1.1] tracking-tight mb-4">
              Your Home in <br className="hidden md:block"/><span className="text-brand-gold">Manhattan</span> Starts Here.
            </h1>
            <h2 className="text-2xl md:text-3xl font-light text-brand-gold/90 italic mb-8">
              맨해튼에서의 새로운 시작
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg md:text-xl mb-12">
              Trusted by the Korean-American community and international clients. Premium residential & commercial real estate solutions in the heart of NYC.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#services" className="bg-brand-gold text-brand-charcoal px-8 py-4 rounded-sm font-bold hover:bg-brand-gold-hover transition-colors uppercase tracking-widest text-sm">
                Find My Space
              </a>
              <a href="#contact" className="border border-brand-gold text-brand-gold px-8 py-4 rounded-sm font-bold hover:bg-brand-gold/10 transition-colors uppercase tracking-widest text-sm">
                Contact Us / 문의하기
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Bar */}
      <div id="trust-bar" className="bg-white/5 py-6 px-6 border-y border-brand-gold/20 relative z-10">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-x-12 gap-y-6 text-[#F8F9FA] font-medium text-sm md:text-base uppercase tracking-widest text-center">
          <div className="flex flex-col items-center gap-1">
            <div className="text-2xl font-bold">4.9★</div>
            <div className="text-xs uppercase opacity-60 text-brand-gold">Google Rating (47 Reviews)</div>
          </div>
          <div className="flex flex-col items-center gap-1">
            <div className="text-2xl font-bold">Bilingual</div>
            <div className="text-xs uppercase opacity-60 text-brand-gold">Korean & English Specialists</div>
          </div>
          <div className="flex flex-col items-center gap-1">
            <div className="text-2xl font-bold">Manhattan</div>
            <div className="text-xs uppercase opacity-60 text-brand-gold">NYC Experts</div>
          </div>
        </div>
      </div>

      {/* Services */}
      <Section id="services" className="relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#F8F9FA] uppercase tracking-widest">Our Expertise</h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">Comprehensive real estate services tailored to your goals in New York City.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 text-[#F8F9FA]">
          {[
            { id: "svc-rent", icon: Home, title: "Rent an Apartment", ko: "주거용 임대", desc: "Fast, transparent process. We handle the intense paperwork in hours so you can move in without the stress." },
            { id: "svc-lease", icon: Building2, title: "Lease Commercial Space", ko: "상업용 리스", desc: "Expert guidance for retail, office, and restaurant spaces. We negotiate terms that protect your business." },
            { id: "svc-buy", icon: Key, title: "Buy a Home", ko: "주택 매매", desc: "From multi-month searches to closing day, we provide patient end-to-end support for your dream investment." }
          ].map((svc) => (
            <div id={svc.id} key={svc.title} className="bg-brand-gold/5 p-8 rounded-sm border border-brand-gold/20 shadow-sm transition-colors hover:bg-brand-gold/10 group">
              <div className="w-14 h-14 bg-brand-charcoal border border-brand-gold/30 flex items-center justify-center mb-6 text-brand-gold group-hover:-translate-y-1 transition-transform">
                <svc.icon size={28} />
              </div>
              <h3 className="text-xl font-bold mb-1 uppercase tracking-widest">{svc.title}</h3>
              <h4 className="text-sm font-light italic text-brand-gold/90 mb-4">{svc.ko}</h4>
              <p className="text-slate-300 leading-relaxed text-sm">{svc.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Why Us */}
      <Section id="why-us" className="bg-[#0F0F1D] relative z-10 border-y border-white/5">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          <div className="md:w-1/3">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-[#F8F9FA] uppercase tracking-widest">The Artes Difference</h2>
            <p className="text-slate-400 text-lg mb-8">What our clients say sets us apart in the competitive Manhattan market.</p>
            <div className="w-20 h-1 bg-brand-gold text-[#F8F9FA]"></div>
          </div>
          <div className="md:w-2/3 grid sm:grid-cols-2 gap-8 text-[#F8F9FA]">
            {[
              { icon: Clock, title: "Patient & Thorough", desc: "We take months if we have to. You will never feel rushed into a decision you aren't completely confident in." },
              { icon: HeartHandshake, title: "Long-Term Relationships", desc: "Our clients come back year after year. We measure success by your lifetime trust, not a single transaction." },
              { icon: Languages, title: "Bilingual Team", desc: "Fluent in Korean & English. Zero details get lost in translation during crucial negotiations and contracts." },
              { icon: MapPin, title: "Manhattan Insiders", desc: "We know the neighborhoods, the buildings, and the market inside out to uncover hidden opportunities." }
            ].map((item) => (
              <div key={item.title}>
                <div className="flex items-center gap-3 mb-3 text-brand-gold">
                  <item.icon size={24} />
                  <h3 className="text-lg font-bold uppercase tracking-widest text-[#F8F9FA]">{item.title}</h3>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Agent Spotlight */}
      <Section id="agents" className="relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#F8F9FA] uppercase tracking-widest">Meet Your Partners</h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">Dedicated professionals who always have your best interests at heart.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Featured Agent: Suzy */}
          <div id="agent-suzy" className="md:col-span-2 bg-brand-gold/5 border border-brand-gold/20 text-[#F8F9FA] rounded-sm p-8 md:p-12 flex flex-col md:flex-row gap-8 items-center relative">
            <div className="absolute top-6 right-6 text-brand-gold text-sm uppercase font-bold tracking-widest hidden sm:block">Top Producer</div>
            <div className="w-32 h-40 md:w-48 md:h-56 bg-[#2A2A40] border border-brand-gold/30 shrink-0 flex items-center justify-center text-4xl md:text-5xl font-serif italic text-brand-gold">
              SB
            </div>
            <div>
              <h3 className="text-3xl font-bold mb-2 uppercase tracking-wide">Suzy Byun <span className="text-brand-gold/80 font-normal text-xl pl-2 lowercase">(수지 변)</span></h3>
              <p className="text-brand-gold font-bold mb-6 uppercase tracking-widest text-xs">Principal Broker / Founder</p>
              <p className="text-slate-300 text-lg leading-relaxed mb-8 max-w-3xl">
                Suzy has built years-long relationships with her clients. Known for her patience, deep market knowledge, and always acting in the best interest of her clients for both residential and commercial needs. She guides every deal with unparalleled care.
              </p>
              <a href="#contact" className="inline-flex bg-brand-gold text-brand-charcoal px-6 py-3 rounded-sm font-bold uppercase tracking-widest text-sm hover:bg-brand-gold-hover transition-colors">
                Contact Suzy
              </a>
            </div>
          </div>

          {/* Agent: Harry */}
          <div id="agent-harry" className="bg-white/5 rounded-sm p-8 border border-white/10 flex flex-col items-center justify-center text-center text-[#F8F9FA]">
            <h4 className="text-2xl font-bold mb-1 uppercase tracking-wide">Harry <span className="text-brand-gold/80 font-normal text-lg ml-2 lowercase">(해리)</span></h4>
            <p className="text-slate-400 font-bold mb-4 uppercase tracking-widest text-[10px]">Real Estate Agent</p>
            <p className="text-slate-300 leading-relaxed mb-6 text-sm">
              Harry takes the time to truly understand your needs. He is praised for his endless patience and dedication to showing as many options as it takes to find the perfect fit.
            </p>
            <a href="#contact" className="mt-auto text-brand-gold font-bold uppercase tracking-widest text-xs border-b border-brand-gold pb-1 hover:text-white transition-colors">Work with Harry</a>
          </div>

          {/* Agent: June */}
          <div id="agent-june" className="bg-white/5 rounded-sm p-8 border border-white/10 flex flex-col items-center justify-center text-center text-[#F8F9FA]">
            <h4 className="text-2xl font-bold mb-1 uppercase tracking-wide">June <span className="text-brand-gold/80 font-normal text-lg ml-2 lowercase">(준)</span></h4>
            <p className="text-slate-400 font-bold mb-4 uppercase tracking-widest text-[10px]">Real Estate Agent</p>
            <p className="text-slate-300 leading-relaxed mb-6 text-sm">
              A consummate professional and a 'great guy' to work with. June ensures a smooth, stress-free real estate experience from start to finish.
            </p>
            <a href="#contact" className="mt-auto text-brand-gold font-bold uppercase tracking-widest text-xs border-b border-brand-gold pb-1 hover:text-white transition-colors">Work with June</a>
          </div>
        </div>
      </Section>

      {/* Testimonials */}
      <Section id="testimonials" className="relative z-10 bg-[#0F0F1D] border-t border-white/5 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#F8F9FA] uppercase tracking-widest">Client Stories</h2>
          <p className="text-brand-gold text-lg font-bold uppercase tracking-widest text-sm">4.9★ Average on Google Reviews</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 text-[#F8F9FA]">
          {[
            { id: "review-1", name: "Commercial Tenant", quote: "Realty Artes guided me through leasing my business space from start to finish. They made a complex commercial process feel straightforward and manageable." },
            { id: "review-2", name: "Small Business Owner", quote: "We spent months finding the perfect office, and they never lost patience. We never felt rushed, and they truly cared about our business needs." },
            { id: "review-3", name: "Residential Client", quote: "Moving to Manhattan made easy! The paperwork was done in just a few hours, and I moved in fast without any headaches." },
            { id: "review-4", name: "Long-Term Client", quote: "I've worked with Suzy for many years. She knows the Manhattan market inside out and always has my best interests at heart." },
          ].map((review, i) => (
            i === 2 ? (
              <div id={review.id} key={review.name} className="bg-brand-gold text-brand-charcoal p-8 rounded-sm flex flex-col justify-center">
                <p className="italic font-serif text-lg leading-snug font-medium mb-6">"{review.quote}"</p>
                <div className="flex justify-between items-end border-t border-brand-charcoal/20 pt-4">
                  <p className="text-xs font-bold uppercase opacity-80">— {review.name}</p>
                </div>
              </div>
            ) : (
              <div id={review.id} key={review.name} className="bg-white/5 p-8 rounded-sm border border-white/10 relative">
                <p className="text-slate-300 leading-relaxed text-lg italic font-serif mb-6">"{review.quote}"</p>
                <div className="flex justify-between items-end border-t border-white/10 pt-4">
                  <p className="text-[#C9A84C] text-xs font-bold uppercase">— {review.name}</p>
                </div>
              </div>
            )
          ))}
        </div>
      </Section>

      {/* Bilingual Contact Section */}
      <Section id="contact" className="relative z-10 border-t border-white/5 py-24">
        <div className="max-w-4xl mx-auto bg-brand-dark border border-brand-gold/20 rounded-sm shadow-2xl overflow-hidden flex flex-col md:flex-row text-[#F8F9FA]">
          <div className="md:w-5/12 bg-white/5 border-r border-white/10 p-10 flex flex-col justify-between">
            <div>
              <h3 className="text-3xl font-bold mb-2 uppercase tracking-wide">Ready to Move?<br/>Let's Talk.</h3>
              <h4 className="text-brand-gold text-lg font-medium italic mb-8">지금 바로 문의하세요</h4>
              <p className="text-slate-400 mb-8 leading-relaxed text-sm">
                We speak Korean & English.<br/>
                <span className="text-[#F8F9FA]">한국어 상담 가능합니다.</span>
              </p>
            </div>

            <div className="space-y-4 text-sm font-medium tracking-wide">
              <div className="flex items-center gap-3">
                <Phone className="text-brand-gold" size={18} />
                <span>(212) 555-0198</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="text-brand-gold" size={18} />
                <span>info@realtyartes.com</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="text-brand-gold" size={18} />
                <span>Manhattan, New York</span>
              </div>
            </div>
          </div>

          <div className="md:w-7/12 p-10 bg-brand-charcoal">
            <form id="contact-form" className="flex flex-col gap-5 text-sm" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-5">
                <div>
                  <label htmlFor="input-name" className="block text-slate-400 font-bold uppercase tracking-widest text-[10px] mb-2">Name</label>
                  <input id="input-name" type="text" className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-[#F8F9FA] focus:outline-none focus:border-brand-gold transition-colors" placeholder="John Doe" />
                </div>
                <div>
                  <label htmlFor="input-phone" className="block text-slate-400 font-bold uppercase tracking-widest text-[10px] mb-2">Phone</label>
                  <input id="input-phone" type="tel" className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-[#F8F9FA] focus:outline-none focus:border-brand-gold transition-colors" placeholder="(555) 000-0000" />
                </div>
              </div>
              <div>
                <label htmlFor="input-email" className="block text-slate-400 font-bold uppercase tracking-widest text-[10px] mb-2">Email</label>
                <input id="input-email" type="email" className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-[#F8F9FA] focus:outline-none focus:border-brand-gold transition-colors" placeholder="john@example.com" />
              </div>
              <div>
                <label htmlFor="input-intent" className="block text-slate-400 font-bold uppercase tracking-widest text-[10px] mb-2">I'm looking to...</label>
                <select id="input-intent" className="w-full bg-[#1A1A2E] border border-white/10 rounded-sm px-4 py-3 text-[#F8F9FA] focus:outline-none focus:border-brand-gold transition-colors">
                  <option>Rent an Apartment</option>
                  <option>Buy a Home</option>
                  <option>Lease Commercial Space</option>
                  <option>Other Enquiry</option>
                </select>
              </div>
              <div>
                <label htmlFor="input-message" className="block text-slate-400 font-bold uppercase tracking-widest text-[10px] mb-2">Message</label>
                <textarea id="input-message" rows={4} className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-[#F8F9FA] focus:outline-none focus:border-brand-gold transition-colors resize-none" placeholder="Tell us what you are looking for..." />
              </div>
              <button id="submit-contact" type="submit" className="bg-brand-gold text-brand-charcoal font-bold uppercase tracking-widest rounded-sm py-4 mt-2 hover:bg-brand-gold-hover transition-colors text-xs">
                Get in Touch / 문의하기
              </button>
            </form>
          </div>
        </div>
      </Section>

      {/* Footer */}
      <footer id="footer" className="relative z-10 bg-[#0F0F1D] text-slate-500 py-12 px-6 border-t border-white/5 flex flex-col tracking-widest uppercase text-[10px] sm:text-xs">
        <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <span className="font-bold text-slate-400 mb-1">© {new Date().getFullYear()} Realty Artes | BNSK Real Estate Group, LLC</span>
            <span className="opacity-70">아르테스 부동산</span>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 items-center text-center">
            <span className="text-brand-gold font-bold">뉴욕 부동산의 든든한 파트너</span>
            <span>Serving Manhattan & All of NYC</span>
            <span>Korean & English Speaking</span>
          </div>
        </div>
      </footer>
      
      {/* Floating Action Button */}
      <a 
        href="https://auroraadv.co/?tab=wizard" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-brand-gold text-brand-charcoal font-bold px-6 py-4 rounded-full shadow-2xl hover:bg-brand-gold-hover hover:-translate-y-1 transition-all text-sm uppercase tracking-widest border-2 border-brand-charcoal flex items-center justify-center text-center max-w-[200px] sm:max-w-none"
      >
        Get this website for only $999
      </a>
    </div>
  );
}
