import React from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

import Logo from './Logo';

const Navbar = () => {
    const [isOpen, setIsOpen] = React.useState(false);

    return (
        <header className="fixed top-0 w-full z-50 border-b border-cms-border bg-cms-dark/80 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
                <Logo />

                {/* Desktop Menu */}
                <nav className="hidden md:flex space-x-12 text-xs font-semibold tracking-[0.15em] text-cms-text-muted">
                    <a href="#thesis" className="hover:text-cms-accent transition-colors duration-300">THESIS</a>
                    <a href="#portfolio" className="hover:text-cms-accent transition-colors duration-300">PORTFOLIO</a>
                    <a href="#engine" className="hover:text-cms-accent transition-colors duration-300">THE ENGINE</a>
                </nav>

                <div className="hidden md:block">
                    <a href="#login" className="border border-cms-border px-6 py-3 text-xs tracking-widest hover:bg-white hover:text-black transition-all duration-300 font-medium">
                        INVESTOR LOGIN
                    </a>
                </div>

                {/* Mobile Menu Button */}
                <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="md:hidden bg-cms-dark border-b border-cms-border"
                >
                    <div className="flex flex-col p-6 space-y-6 text-sm tracking-widest">
                        <a href="#thesis" onClick={() => setIsOpen(false)}>THESIS</a>
                        <a href="#portfolio" onClick={() => setIsOpen(false)}>PORTFOLIO</a>
                        <a href="#engine" onClick={() => setIsOpen(false)}>THE ENGINE</a>
                        <a href="#login" className="text-cms-accent" onClick={() => setIsOpen(false)}>
                            INVESTOR LOGIN
                        </a>
                    </div>
                </motion.div>
            )}
        </header>
    );
};

export default Navbar;
