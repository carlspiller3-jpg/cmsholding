import React from 'react';
import { ArrowRight, Lock } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="border-t border-cms-border bg-cms-panel pt-24 pb-12">
            <div className="max-w-7xl mx-auto px-6">

                {/* Login Section */}
                <div id="login" className="mb-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h3 className="text-3xl font-serif mb-4">Limited Partner Access</h3>
                        <p className="text-cms-text-muted mb-8 max-w-md">
                            The data room. Live liquidity tracking, quarterly audits, and capital call management for our partners.
                        </p>
                    </div>
                    <div className="bg-cms-dark border border-cms-border p-8 max-w-md w-full mx-auto lg:mx-0 shadow-2xl shadow-black/50">
                        <div className="flex justify-between items-center mb-6">
                            <span className="text-xs uppercase tracking-widest text-cms-text-muted">Secure Login</span>
                            <Lock className="w-4 h-4 text-cms-accent" />
                        </div>
                        <div className="space-y-4">
                            <input type="text" placeholder="Investor ID" className="w-full bg-cms-panel border border-cms-border px-4 py-3 text-sm focus:outline-none focus:border-cms-accent text-white placeholder-cms-text-muted/50 transition-colors" />
                            <input type="password" placeholder="Password" className="w-full bg-cms-panel border border-cms-border px-4 py-3 text-sm focus:outline-none focus:border-cms-accent text-white placeholder-cms-text-muted/50 transition-colors" />
                            <button className="w-full bg-cms-accent text-black font-bold uppercase tracking-widest text-xs py-4 hover:bg-white transition-colors duration-300 flex justify-center items-center gap-2">
                                Access Terminal <ArrowRight className="w-3 h-3" />
                            </button>
                        </div>
                    </div>
                </div>

                <div className="h-px w-full bg-cms-border mb-12" />

                <div className="flex flex-col md:flex-row justify-between items-center text-xs text-cms-text-muted">
                    <div className="flex flex-col md:flex-row gap-8 mb-8 md:mb-0">
                        <span>© {new Date().getFullYear()} CMS HOLDINGS LTD.</span>
                        <span>Registered in England and Wales.</span>
                    </div>
                    <div className="flex gap-8">
                        <a href="#" className="hover:text-white transition-colors">PRIVACY POLICY</a>
                        <a href="#" className="hover:text-white transition-colors">TERMS OF USE</a>
                        <a href="#" className="hover:text-white transition-colors">CONTACT</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
