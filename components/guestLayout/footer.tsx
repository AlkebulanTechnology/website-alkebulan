'use client';
import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';

const Footer = () => {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const ref = useRef<HTMLDivElement>(null);
    const router = useRouter();
    const handleMouseMove = (e: React.MouseEvent) => {
        if (!ref.current) return;
        const { clientX, clientY } = e;
        const { left, top, width, height } =
            ref.current.getBoundingClientRect();
        const x = (clientX - (left + width / 2)) * 0.3; // Magnetic strength
        const y = (clientY - (top + height / 2)) * 0.3;
        setPosition({ x, y });
    };

    const handleMouseLeave = () => {
        setPosition({ x: 0, y: 0 });
    };

    return (
        <footer className="bg-[#050505] text-white pt-20 pb-10 px-6 md:px-20 border-t border-white/10">
            <div className="flex flex-col items-center justify-center min-h-[50vh] gap-10">
                <p className="text-gray-500 uppercase tracking-widest text-sm">
                    Got an idea?
                </p>

                {/* Magnetic Button Container */}
                <motion.div
                    ref={ref}
                    onClick={() => {
                        window.scrollTo(0, 0);
                        router.push('/contact');
                    }}
                    onMouseMove={handleMouseMove}
                    onMouseLeave={handleMouseLeave}
                    animate={{ x: position.x, y: position.y }}
                    transition={{
                        type: 'spring',
                        stiffness: 150,
                        damping: 15,
                        mass: 0.1,
                    }}
                    className="relative group cursor-hover"
                >
                    <div className="absolute inset-0 bg-white rounded-full blur-[50px] opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
                    <div className="relative w-64 h-64 md:w-96 md:h-96 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white/5 transition-colors duration-300">
                        <h2 className="font-display text-6xl md:text-8xl text-center leading-none pointer-events-none">
                            START
                            <br />
                            PROJECT
                        </h2>
                    </div>
                </motion.div>
            </div>

            <div className="mt-20 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600 uppercase tracking-widest gap-4">
                <span>© 2025 Akebulan technology</span>
                <div className="flex gap-8">
                    <a
                        href="#"
                        className="hover:text-white transition-colors cursor-hover"
                    >
                        Privacy
                    </a>
                    <a
                        href="#"
                        className="hover:text-white transition-colors cursor-hover"
                    >
                        Terms
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
