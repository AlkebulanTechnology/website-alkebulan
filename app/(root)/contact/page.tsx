'use client';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const Contact: React.FC = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="pt-32 pb-20 px-6 md:px-20 bg-[#050505] min-h-screen flex flex-col md:flex-row gap-20"
        >
            {/* Left Column: Big Text */}
            <div className="md:w-1/2">
                <h1 className="font-display text-7xl md:text-[10rem] leading-[0.8]">
                    LET&apos;S
                    <br />
                    <span className="text-outline text-transparent">TALK</span>
                </h1>
                <div className="mt-10 md:mt-20 space-y-8">
                    <div>
                        <h3 className="text-gray-500 uppercase tracking-widest text-xs mb-2">
                            Email
                        </h3>
                        <a
                            href="mailto:alkebulantechnology@gmail.com"
                            className="text-2xl hover:text-accent-color transition-colors cursor-hover"
                        >
                            alkebulan-technology@gmail.com
                        </a>
                    </div>
                    <div>
                        <h3 className="text-gray-500 uppercase tracking-widest text-xs mb-2">
                            Studio
                        </h3>
                        <p className="text-xl text-gray-300">
                            1080 Unknow avenue
                            <br />
                            Douala, Akwa
                        </p>
                    </div>
                </div>
            </div>

            {/* Right Column: Minimalist Form */}
            <div className="md:w-1/2 flex flex-col justify-center">
                <form className="space-y-12">
                    <div className="group">
                        <label className="block text-gray-500 text-xs uppercase tracking-widest mb-2 group-focus-within:text-white transition-colors">
                            Name
                        </label>
                        <input
                            type="text"
                            className="w-full bg-transparent border-b border-white/20 py-4 text-2xl focus:outline-none focus:border-white transition-colors text-white placeholder-white/10"
                            placeholder="John Doe"
                        />
                    </div>
                    <div className="group">
                        <label className="block text-gray-500 text-xs uppercase tracking-widest mb-2 group-focus-within:text-white transition-colors">
                            Email
                        </label>
                        <input
                            type="email"
                            className="w-full bg-transparent border-b border-white/20 py-4 text-2xl focus:outline-none focus:border-white transition-colors text-white placeholder-white/10"
                            placeholder="john@example.com"
                        />
                    </div>
                    <div className="group">
                        <label className="block text-gray-500 text-xs uppercase tracking-widest mb-2 group-focus-within:text-white transition-colors">
                            Project Details
                        </label>
                        <textarea
                            rows={4}
                            className="w-full bg-transparent border-b border-white/20 py-4 text-2xl focus:outline-none focus:border-white transition-colors text-white placeholder-white/10 resize-none"
                            placeholder="Tell us about your vision..."
                        />
                    </div>

                    <button
                        type="button"
                        className="w-full py-8 border border-white/20 hover:bg-white hover:text-black transition-all duration-300 flex justify-between items-center px-8 group cursor-hover mt-10"
                    >
                        <span className="text-xl font-display uppercase tracking-wider">
                            Send Request
                        </span>
                        <ArrowUpRight className="group-hover:rotate-45 transition-transform duration-300" />
                    </button>
                </form>
            </div>
        </motion.div>
    );
};

export default Contact;
