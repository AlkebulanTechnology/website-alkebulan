'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';

const Nav = () => {
    const [isOpen, setIsOpen] = useState(false);
    const menuItems = [
        { title: 'Home', path: '/' },
        { title: 'Journal', path: '/blog' },
        { title: 'Podcast', path: '/podcast' },
        { title: 'Contact', path: '/contact' },
    ];

    return (
        <>
            {/* Pill Navbar */}
            <motion.nav
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                    duration: 0.8,
                    delay: 0.5,
                    ease: [0.22, 1, 0.36, 1],
                }}
                className="fixed top-6 right-48 left-48 z-40"
            >
                <div className="relative group">
                    {/* Glass Container */}
                    <div className="absolute inset-0 bg-white/5 backdrop-blur-xl rounded-md border border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.36)] transition-all duration-300 group-hover:border-white/20 group-hover:bg-white/10" />

                    {/* Content */}
                    <div className="relative px-6 py-4 md:px-8 md:py-4 flex items-center justify-between">
                        <Link
                            href="/"
                            className="flex flex-col items-start cursor-hover group/logo"
                        >
                            <span className="text-xl font-display font-bold tracking-wider text-white group-hover/logo:text-accent-color transition-colors">
                                ALKEBULAN
                            </span>
                            <span className="text-[0.5rem] uppercase tracking-[0.3em] text-gray-400 group-hover/logo:text-white transition-colors hidden sm:block">
                                Technology
                            </span>
                        </Link>

                        <div className="flex items-center gap-6">
                            <div className="hidden md:flex items-center gap-2 text-[10px] uppercase tracking-widest text-gray-500 font-mono">
                                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
                                Available for work
                            </div>

                            <div className="h-6 w-px bg-white/10 hidden md:block"></div>

                            <button
                                onClick={() => setIsOpen(true)}
                                className="group/menu flex items-center gap-3 cursor-hover"
                            >
                                <span className="text-xs font-bold uppercase tracking-widest hidden md:block text-white transition-colors group-hover/menu:text-gray-300">
                                    Menu
                                </span>
                                <div className="p-2 rounded-full bg-white/5 border border-white/10 group-hover/menu:bg-white group-hover/menu:text-black transition-all duration-300">
                                    <Menu className="w-5 h-5" />
                                </div>
                            </button>
                        </div>
                    </div>
                </div>
            </motion.nav>

            {/* Fullscreen Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ y: '-100%' }}
                        animate={{ y: 0 }}
                        exit={{ y: '-100%' }}
                        transition={{ duration: 0.2, ease: 'circInOut' }}
                        className="fixed inset-0 bg-[#0a0a0a] z-50 flex flex-col justify-center items-center text-white"
                    >
                        {/* Background noise texture for menu */}
                        <div
                            className="absolute inset-0 opacity-[0.03] pointer-events-none"
                            style={{
                                backgroundImage:
                                    "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E\")",
                            }}
                        ></div>

                        <button
                            onClick={() => setIsOpen(false)}
                            className="absolute top-8 right-8 md:top-12 md:right-12 p-4 transition-transform duration-300 cursor-hover group"
                        >
                            <div className="flex items-center gap-3">
                                <span className="text-xs uppercase tracking-widest text-gray-500 group-hover:text-white transition-colors hidden md:block">
                                    Close
                                </span>
                                <div className="p-3 rounded-full border border-white/20 group-hover:bg-white group-hover:text-black transition-colors">
                                    <X className="w-6 h-6" />
                                </div>
                            </div>
                        </button>

                        <div className="flex flex-col gap-2 items-center relative z-10">
                            {menuItems.map((item, index) => (
                                <Link
                                    key={index}
                                    href={item.path}
                                    onClick={() => setIsOpen(false)}
                                    className="group relative overflow-hidden"
                                >
                                    <motion.span
                                        initial={{ y: 100, opacity: 0 }}
                                        animate={{ y: 0, opacity: 1 }}
                                        transition={{
                                            delay: 0.1 * index + 0.4,
                                            duration: 0.5,
                                            ease: 'easeInOut',
                                        }}
                                        className={`block font-display text-6xl md:text-9xl leading-none transition-all duration-500 cursor-hover text-white`}
                                    >
                                        {item.title}
                                    </motion.span>
                                    <div className="h-px w-full bg-white scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left mt-2" />
                                </Link>
                            ))}
                        </div>

                        <div className="absolute bottom-12 w-full px-12 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 uppercase tracking-widest">
                            <span className="hidden md:block">
                                Based in Douala, CMR
                            </span>
                            <div className="flex gap-8">
                                <a
                                    href="#"
                                    className="hover:text-white transition-colors cursor-hover"
                                >
                                    Instagram
                                </a>
                                <a
                                    href="#"
                                    className="hover:text-white transition-colors cursor-hover"
                                >
                                    LinkedIn
                                </a>
                                <a
                                    href="#"
                                    className="hover:text-white transition-colors cursor-hover"
                                >
                                    Twitter
                                </a>
                                <Link
                                    href="/admin"
                                    className="text-white transition-colors cursor-hover"
                                >
                                    Admin
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Nav;
