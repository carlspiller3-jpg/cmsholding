import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <section className="min-h-screen flex flex-col justify-center items-center text-center px-4 relative overflow-hidden pt-20">
            {/* Background elements */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cms-accent/5 rounded-full blur-[100px]" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-900/10 rounded-full blur-[100px]" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="max-w-5xl z-10 relative"
            >
                <div className="flex justify-center mb-8">
                    <div className="h-px w-20 bg-cms-accent block" />
                </div>

                <h2 className="text-cms-accent uppercase tracking-[0.3em] text-xs md:text-sm mb-8 font-semibold">
                    Private Equity and Venture Capital
                </h2>

                <h1 className="text-4xl md:text-6xl lg:text-8xl font-serif mb-10 leading-[1.1] text-white">
                    Building <span className="italic font-light text-cms-accent">Generational</span> Value.
                </h1>

                <p className="text-lg md:text-xl text-cms-text-muted max-w-2xl mx-auto leading-relaxed font-light font-sans border-l-2 border-cms-accent pl-6 text-left md:text-center md:border-l-0 md:pl-0">
                    We provide the strategic capital and operational infrastructure to turn today's disruptors into tomorrow's institutions.
                </p>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 1 }}
                    className="mt-16 flex flex-col md:flex-row gap-6 justify-center items-center"
                >
                    <a href="#portfolio" className="group relative px-8 py-4 bg-white text-black text-xs font-bold tracking-widest overflow-hidden">
                        <span className="relative z-10 group-hover:text-white transition-colors duration-300">EXPLORE PORTFOLIO</span>
                        <div className="absolute inset-0 bg-cms-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left ease-out" />
                    </a>
                    <a href="#thesis" className="px-8 py-4 border border-cms-border text-xs font-bold tracking-widest hover:border-white transition-colors">
                        OUR THESIS
                    </a>
                </motion.div>
            </motion.div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2"
            >
                <span className="text-[10px] tracking-widest text-cms-text-muted uppercase">Scroll</span>
                <div className="w-px h-12 bg-gradient-to-b from-cms-accent to-transparent" />
            </motion.div>
        </section>
    );
};

export default Hero;
