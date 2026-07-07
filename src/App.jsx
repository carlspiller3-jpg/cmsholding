import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import AcquisitionMemorandum from './components/AcquisitionMemorandum';
import InvoiceTemplate from './components/InvoiceTemplate';

// --- Components ---

const Navbar = ({ scrolled }) => (
  <motion.nav
    className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-white/95 backdrop-blur-md border-b border-cms-border py-4' : 'bg-transparent py-6'}`}
    initial={{ opacity: 0, y: -20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
  >
    <div className="max-w-7xl mx-auto px-6 lg:px-8 flex justify-between items-center">
      <div className={`text-lg font-serif tracking-[0.25em] font-semibold ${scrolled ? 'text-cms-black' : 'text-white'}`}>
        CMS HOLDINGS
      </div>
      <div className={`hidden md:flex space-x-12 items-center text-[10px] font-sans tracking-[0.25em] font-medium ${scrolled ? 'text-cms-black' : 'text-white/80'}`}>
        <a href="#thesis" className="hover:opacity-75 transition-opacity">THESIS</a>
        <a href="#approach" className="hover:opacity-75 transition-opacity">PILLARS</a>
        <a href="#portfolio" className="hover:opacity-75 transition-opacity">HOLDINGS</a>
        <a href="#invoice" className="hover:opacity-75 transition-opacity">INVOICE</a>
        <a href="#contact" className="hover:opacity-75 transition-opacity">CONTACT</a>
        <a href="#memorandum" className="hover:opacity-75 border border-cms-platinum px-3 py-1.5 hover:bg-cms-platinum hover:text-black transition-all duration-300 font-semibold text-cms-platinum">UKFT PROPOSAL</a>
      </div>
    </div>
  </motion.nav>
);

const Hero = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 200]);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-cms-dark text-white">
      <motion.div style={{ y }} className="absolute inset-0">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <img
          src="/hero.jpg"
          alt="Modern Architecture"
          className="w-full h-full object-cover opacity-90"
        />
      </motion.div>

      <div className="relative z-20 h-full flex flex-col justify-center items-center text-center px-6">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-[10px] tracking-[0.5em] uppercase mb-8 font-sans font-semibold text-cms-platinum"
        >
          Private Equity & Venture Capital
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1, ease: "easeOut" }}
          className="text-4xl md:text-6xl lg:text-8xl font-serif font-light tracking-[0.2em] mb-10 leading-[1.1] max-w-6xl uppercase"
        >
          Active<br /> <span className="font-semibold text-cms-platinum">Capital</span> Scale
        </motion.h1>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          <a href="#portfolio" className="group mt-8 px-10 py-4 border border-white/20 hover:border-white hover:bg-white hover:text-black transition-all duration-500 font-sans text-[10px] tracking-[0.25em] uppercase flex items-center gap-4">
            View Holdings
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-white/40"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ChevronDown className="w-6 h-6" />
      </motion.div>
    </section>
  );
};

const ThesisSection = () => (
  <section id="thesis" className="min-h-[80vh] flex items-center bg-cms-dark text-white relative overflow-hidden py-32 border-t border-white/10">
    <div className="absolute inset-0 bg-subtle-grid opacity-5"></div>
    <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full flex flex-col md:flex-row gap-16 items-start relative z-10 pt-12">
      <div className="md:w-1/3">
        <h3 className="text-[10px] font-sans tracking-[0.4em] uppercase mb-6 text-cms-platinum font-semibold">The Mandate</h3>
        <p className="font-serif text-3xl md:text-4xl tracking-widest leading-tight uppercase">
          Active Scale.<br/>Permanent growth.
        </p>
      </div>
      <div className="md:w-2/3 md:pl-12 grid grid-cols-1 md:grid-cols-2 gap-12 font-sans text-sm leading-relaxed text-white/70 pt-2">
        <p>
          CMS Holdings is a modern private equity vehicle built for high conviction capital deployment. We partner with elite operations across sports, logistics, and communications, delivering not just liquidity, but the active strategic infrastructure needed to build market leaders.
        </p>
        <p>
          We operate with speed and operational discipline. By centralizing core engineering, corporate public relations, and financial systems, we allow our portfolio assets to focus entirely on category dominance.
        </p>
      </div>
    </div>
  </section>
);

const ServiceCard = ({ number, title, desc }) => (
  <div className="group border-t border-black/10 hover:border-black/100 pt-8 transition-colors duration-500 cursor-pointer">
    <div className="flex justify-between items-start mb-6">
      <span className="text-xs font-sans text-cms-muted/60 group-hover:text-black transition-colors">{number}</span>
      <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300 text-black" />
    </div>
    <h3 className="font-serif text-xl tracking-wider uppercase mb-4 group-hover:translate-x-2 transition-transform duration-500">{title}</h3>
    <p className="font-sans text-sm text-cms-muted/80 leading-relaxed max-w-sm group-hover:text-black transition-colors">
      {desc}
    </p>
  </div>
);

const ApproachSection = () => (
  <section id="approach" className="min-h-[80vh] flex items-center bg-white text-cms-black py-32 border-t border-cms-border">
    <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
      <div className="mb-20 border-b border-black/10 pb-8 flex flex-col md:flex-row justify-between items-end gap-4">
        <div>
          <h2 className="text-4xl md:text-5xl font-serif tracking-widest uppercase mb-4">Investment Pillars</h2>
          <p className="font-sans text-cms-muted max-w-2xl text-base">
            Deploying strategic liquidity into cash-flowing operations, backed by centralized management expertise.
          </p>
        </div>
        <div className="hidden md:block text-xs font-sans tracking-[0.3em] uppercase text-cms-muted/80">
          Mandate Focus
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        <ServiceCard
          number="01"
          title="Sports & Talent"
          desc="Developing elite athlete paths, commercial brand monetization, and premium agency representation platforms."
        />
        <ServiceCard
          number="02"
          title="Logistics & Freight"
          desc="Backing critical distribution hubs, freight shipping networks, and scalable business-to-business logistics assets."
        />
        <ServiceCard
          number="03"
          title="Public Relations & Media"
          desc="Acquiring high-tier communications networks, strategic public relations firms, and digital outreach portfolios."
        />
      </div>
    </div>
  </section>
);

const PortfolioSection = () => {
  const holdings = [
    {
      name: "Icon Sports Agency",
      category: "Talent Management",
      desc: "Our flagship athletic agency asset. Providing premier commercial brand monetization, contract representation, and strategic scaling for elite sporting talent.",
      status: "Active"
    },
    {
      name: "Logistics Acquisition Pipeline",
      category: "Acquisition Mandate",
      desc: "Actively deploying capital into commercial freight distribution networks and logistics infrastructure operations with stable recurring cash flow.",
      status: "Seeking Target"
    },
    {
      name: "Media & PR Acquisition Pipeline",
      category: "Acquisition Mandate",
      desc: "Targeting corporate marketing agencies, public relations networks, and enterprise scale communication portfolios.",
      status: "Seeking Target"
    },
    {
      name: "Sports Pathways Pipeline",
      category: "Acquisition Mandate",
      desc: "Identifying academy pathway assets, scout networks, and elite training facility operators to expand the talent pipeline.",
      status: "Seeking Target"
    }
  ];

  return (
    <section id="portfolio" className="min-h-screen bg-cms-light text-cms-black py-32 border-t border-cms-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <div className="mb-20 border-b border-black/10 pb-8 flex flex-col md:flex-row justify-between items-end">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif tracking-widest uppercase mb-4">Capital Deployment</h2>
            <p className="font-sans text-cms-muted text-base">High-conviction positions in cash-flowing operations.</p>
          </div>
          <div className="hidden md:block text-xs font-sans tracking-[0.3em] uppercase text-cms-muted/80">
            Active Holdings
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
          {holdings.map((item, index) => (
            <a key={index} href="#" className="group bg-white p-10 border border-cms-border hover:border-black transition-all duration-500 flex flex-col cursor-pointer">
              <div className="flex justify-between items-start mb-6">
                <div className="text-[10px] font-sans tracking-[0.25em] text-cms-muted uppercase border-b border-cms-border pb-2 inline-block">
                  {item.category}
                </div>
                <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-500 text-black" />
              </div>
              <h3 className="text-2xl font-serif tracking-wider uppercase mb-4 group-hover:translate-x-1 transition-transform duration-500">{item.name}</h3>
              <p className="text-sm font-sans text-cms-muted leading-relaxed mb-8 flex-grow border-l border-transparent group-hover:border-black pl-0 group-hover:pl-4 transition-all duration-500">
                {item.desc}
              </p>
              <div className="flex justify-between items-center pt-6 border-t border-cms-border">
                <span className="text-[9px] uppercase tracking-widest text-cms-muted">Status</span>
                <span className="text-[9px] uppercase tracking-widest text-cms-black flex items-center gap-2 font-semibold">
                  <span className={`w-1.5 h-1.5 rounded-full ${item.status === 'Active' ? 'bg-black' : 'bg-cms-platinum'}`}></span>
                  {item.status}
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer id="contact" className="bg-cms-dark text-white py-24 border-t border-white/10">
    <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full grid grid-cols-1 md:grid-cols-2 gap-16 items-start pb-20">
      <div>
        <h4 className="font-serif text-2xl tracking-widest uppercase mb-6">CMS HOLDINGS</h4>
        <p className="text-white/50 text-sm max-w-xs font-sans leading-relaxed">
          The new standard for private asset scale. Built for agility. Scaled for permanence.
        </p>
      </div>
      <div className="grid grid-cols-3 gap-8 font-sans text-[10px] tracking-[0.2em] uppercase">
        <div className="flex flex-col gap-4">
          <span className="text-white/30 font-semibold mb-2">Social</span>
          <a href="#" className="hover:text-white transition-colors">Twitter</a>
          <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
        </div>
        <div className="flex flex-col gap-4">
          <span className="text-white/30 font-semibold mb-2">Legal</span>
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
          <a href="#" className="hover:text-white transition-colors">Terms</a>
        </div>
        <div className="flex flex-col gap-4">
          <span className="text-white/30 font-semibold mb-2">Tools</span>
          <a href="#invoice" className="hover:text-white transition-colors">Invoice Builder</a>
          <a href="#memorandum" className="hover:text-white transition-colors text-cms-platinum font-semibold">UKFT Proposal</a>
        </div>
      </div>
    </div>
    
    <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full pb-12 text-[10px] text-white/40 leading-relaxed font-sans border-t border-white/5 pt-12">
      <p className="mb-3 font-semibold uppercase tracking-wider text-white/60">FCA Regulatory Notice & Disclaimer</p>
      <p className="mb-2">
        CMS Holdings Partnership Limited operates strictly as a proprietary investment vehicle deploying its own balance sheet capital. The firm does not seek, accept, solicit, or manage third-party deposits or external investment capital from retail investors or the general public. This website and any materials contained herein are for informational purposes only and are intended solely for prospective transaction counterparties, corporate management, and portfolio partners. Nothing on this website constitutes investment advice, a recommendation, or an offer or solicitation to sell, or a solicitation of an offer to buy, any security, financial instrument, or investment product.
      </p>
      <p>
        CMS Holdings Partnership Limited is not authorised or regulated by the UK Financial Conduct Authority (FCA). Accordingly, the regulatory protections afforded to retail clients under the Financial Services and Markets Act 2000 (FSMA) or the rules of the FCA do not apply to any communications or transactions with us. Proprietary investments carry significant risk, and capital is fully at risk. Past performance is not a guarantee of future returns.
      </p>
    </div>

    <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full pt-8 border-t border-white/5 flex justify-between text-[9px] text-white/30 font-sans uppercase tracking-[0.2em]">
      <span>© 2026 CMS Holdings Partnership Ltd.</span>
      <span>London • New York • Singapore</span>
    </div>
  </footer>
);

// --- Main App ---

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [hash, setHash] = useState(window.location.hash);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    const handleHashChange = () => setHash(window.location.hash);
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('hashchange', handleHashChange);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  if (hash === '#memorandum') {
    return <AcquisitionMemorandum onBack={() => { window.location.hash = ''; }} />;
  }

  if (hash === '#invoice') {
    return <InvoiceTemplate onBack={() => { window.location.hash = ''; }} />;
  }

  return (
    <div className="bg-white min-h-screen selection:bg-cms-platinum selection:text-black">
      <Navbar scrolled={scrolled} />
      <main>
        <Hero />
        <ThesisSection />
        <ApproachSection />
        <PortfolioSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
