import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Scale, LineChart, Shield, Globe, Users } from 'lucide-react';

const TheEngine = () => {
    const services = [
        { name: "Strategic Finance", icon: <LineChart className="w-5 h-5" /> },
        { name: "Legal and Compliance", icon: <Scale className="w-5 h-5" /> },
        { name: "Growth Engineering", icon: <Globe className="w-5 h-5" /> },
        { name: "Risk Management", icon: <Shield className="w-5 h-5" /> },
        { name: "Executive Talent", icon: <Users className="w-5 h-5" /> },
        { name: "Corporate Affairs", icon: <Briefcase className="w-5 h-5" /> },
    ];

    return (
        <section id="engine" className="py-32 border-t border-cms-border bg-cms-dark relative overflow-hidden">
            <div className="absolute inset-0 grid-bg opacity-30"></div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="text-center md:text-left mb-16">
                    <h2 className="text-cms-accent uppercase tracking-[0.2em] text-sm mb-4 font-semibold">The Engine</h2>
                    <h3 className="text-4xl md:text-5xl font-serif leading-tight mb-6">The <span className="italic">Central Nervous System</span></h3>
                    <p className="text-cms-text-muted max-w-2xl text-lg leading-relaxed">
                        Founders are visionaries, not administrators. We centralise critical operations including finance, legal, and logistics so our portfolio companies can focus purely on product and market domination.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-1 bg-cms-panel border border-cms-border p-8 flex flex-col justify-center border-l-4 border-l-cms-accent">
                        <h4 className="text-2xl font-serif mb-4 text-white">The Fortress</h4>
                        <p className="text-sm text-cms-text-muted mb-8">
                            Our central hub provides Institutional Sovereignty. Robust financial controls, watertight legal frameworks, and corporate governance that lets you sleep at night.
                        </p>
                        <div className="flex gap-2">
                            <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>
                            <span className="text-xs uppercase tracking-widest text-green-500">Systems Operational</span>
                        </div>
                    </div>

                    <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {services.map((service, idx) => (
                            <motion.div
                                key={idx}
                                className="bg-cms-dark/50 border border-cms-border p-6 flex items-center gap-4 hover:bg-cms-panel transition-colors"
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                            >
                                <div className="p-3 bg-cms-accent/10 text-cms-accent rounded-sm">
                                    {service.icon}
                                </div>
                                <span className="font-serif text-lg">{service.name}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TheEngine;
