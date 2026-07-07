import React from 'react';
import { motion } from 'framer-motion';
import { Target, TrendingUp, Cpu } from 'lucide-react';

const Thesis = () => {
    const pillars = [
        {
            title: "Market Resonance",
            icon: <Target className="w-8 h-8 text-cms-accent" />,
            desc: "We don't guess. We refine your core offering until it solves a burning problem for a specific audience. If it doesn't stick, we don't scale it.",
        },
        {
            title: "Revenue Infrastructure",
            icon: <Cpu className="w-8 h-8 text-cms-accent" />,
            desc: "Traffic is vanity. We build advanced digital architectures designed for one thing: converting attention into cash flow with ruthless efficiency.",
        },
        {
            title: "Aggressive Acquisition",
            icon: <TrendingUp className="w-8 h-8 text-cms-accent" />,
            desc: "We flood the zone. Identifying winning creative assets and scaling them relentlessly to dominate market share before competitors wake up.",
        }
    ];

    return (
        <section id="thesis" className="py-32 border-t border-cms-border relative bg-cms-panel">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                    <div className="lg:col-span-4">
                        <h2 className="text-cms-accent uppercase tracking-[0.2em] text-sm mb-4 font-semibold">The Thesis</h2>
                        <h3 className="text-4xl md:text-5xl font-serif mb-6 leading-tight">Active Capital, <span className="italic text-cms-accent">Deployed Intelligently.</span></h3>
                        <p className="text-cms-text-muted leading-relaxed mb-8">
                            Fast moving markets require active partnership. We operate as a strategic ally, deploying our centralized engine to turn promising concepts into established market leaders.
                        </p>
                        <div className="h-px w-full bg-gradient-to-r from-cms-accent to-transparent mb-8" />
                    </div>

                    <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-8">
                        {pillars.map((pillar, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2 }}
                                className="bg-cms-dark border border-cms-border p-8 hover:border-cms-accent transition-colors duration-500 group"
                            >
                                <div className="mb-6 bg-cms-panel p-4 inline-block rounded-none border border-cms-border group-hover:border-cms-accent/50 transition-colors">
                                    {pillar.icon}
                                </div>
                                <h4 className="text-xl font-serif mb-4 flex items-center gap-2">
                                    <span className="text-xs font-sans text-cms-accent/50">0{index + 1}</span>
                                    {pillar.title}
                                </h4>
                                <p className="text-sm text-cms-text-muted leading-relaxed">
                                    {pillar.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Thesis;
