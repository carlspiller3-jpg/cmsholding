import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, ArrowRight } from 'lucide-react';

const Portfolio = () => {
    const portfolio = [
        {
            name: "UK Football Trials",
            category: "Sports Recruitment",
            desc: "The UK's market leader in independent football trials. Serves as the primary talent acquisition pipeline for Icon Sports Agency.",
            status: "Acquisition Target",
        },
        {
            name: "Icon Sports Agency",
            category: "Talent Management",
            desc: "Talent management for the modern athlete. We focus on brand equity and enduring wealth preservation, not just contract negotiation.",
            status: "Services",
        }
    ];

    return (
        <section id="portfolio" className="py-32 border-t border-cms-border relative">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-20">
                    <div>
                        <h2 className="text-cms-accent uppercase tracking-[0.2em] text-sm mb-4 font-semibold">Portfolio</h2>
                        <h3 className="text-4xl md:text-5xl font-serif leading-tight">Current <span className="italic">Ventures</span></h3>
                    </div>
                    <a href="#" className="flex items-center gap-2 text-sm tracking-widest border-b border-cms-accent pb-1 mt-6 md:mt-0 hover:text-cms-accent transition-colors">
                        VIEW ALL HOLDINGS <ArrowRight className="w-4 h-4" />
                    </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border-t border-l border-cms-border max-w-5xl mx-auto">
                    {portfolio.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="p-10 border-r border-b border-cms-border relative group hover:bg-cms-panel transition-colors duration-500"
                        >
                            <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <ExternalLink className="w-5 h-5 text-cms-accent" />
                            </div>
                            <div className="mb-6">
                                <span className="text-xs uppercase tracking-widest text-cms-accent border border-cms-accent/20 px-2 py-1 bg-cms-accent/5">
                                    {item.category}
                                </span>
                            </div>
                            <h4 className="text-2xl font-serif mb-4 group-hover:text-white transition-colors">{item.name}</h4>
                            <p className="text-sm text-cms-text-muted leading-relaxed mb-6">
                                {item.desc}
                            </p>
                            <div className="mt-auto pt-4 border-t border-cms-border/50 flex justify-between items-center text-xs text-cms-text-muted">
                                <span>STATUS</span>
                                <span className="text-white">{item.status}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Portfolio;
