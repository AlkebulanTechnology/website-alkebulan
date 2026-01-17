'use client';
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, ArrowUpRight } from 'lucide-react';
import { ServiceItem } from '@/type/services';
import Link from 'next/link';

const services: ServiceItem[] = [
    {
        id: 1,
        title: 'Web Development',
        description: 'Immersive WebGL & React Applications',
        tags: ['Frontend', 'Backend', '3D'],
        details:
            'We build digital flagship stores, not just websites. Using cutting-edge frameworks like React, Next.js, and Three.js, we craft high-performance platforms that feel alive. Our code is as clean as our design.',
        features: [
            'Parralax & 3D Experiences',
            'Fullstack web app',
            'Performance Optimization',
            'Progressive Web Apps (PWA)',
        ],
    },
    {
        id: 2,
        title: 'Blockchain',
        description: 'Smart Contracts & dApps Architecture',
        tags: ['Solidity', 'Web3', 'Audits'],
        details:
            'Navigate the decentralized future with confidence. We architect secure, scalable smart contracts and intuitive dApps that bridge the gap between complex protocols and end-user experience.',
        features: [
            'Smart Contract Development',
            'DeFi Protocol Architecture',
            'NFT Marketplace Solutions',
            'Security Auditing & Optimization',
        ],
    },
    {
        id: 3,
        title: 'Mobile Apps',
        description: 'Native performance, cross-platform reach',
        tags: ['React Native', 'iOS', 'Android'],
        details:
            'Fluid interfaces meeting native power. We develop cross-platform mobile applications that maintain 60fps performance while sharing a single codebase, reducing time-to-market without compromising quality.',
        features: [
            'React Native Development',
            'iOS & Android Deployment',
            'Native Module Integration',
            'Offline-First Architecture',
        ],
    },
    {
        id: 4,
        title: 'Knowledge transfer',
        description: 'Complete bootcamp for helping students to level up',
        tags: ['Design', 'Frontent', 'Backend'],
        details:
            'Enhanced lesson built to help our students to improve their skills, craft fullstack app from design to code',
        features: [
            'Video Course',
            'Home Assessment',
            'Bootcamp',
            'Development method',
        ],
    },
];

const Services: React.FC = () => {
    const [hoveredService, setHoveredService] = useState<number | null>(null);
    const [selectedService, setSelectedService] = useState<ServiceItem | null>(
        null
    );

    // Lock body scroll when modal is open
    useEffect(() => {
        if (selectedService) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [selectedService]);

    return (
        <section className="py-24 md:py-40 px-6 md:px-20 relative bg-[#050505]">
            <div className="mb-20">
                <h2 className="text-sm text-gray-500 uppercase tracking-[0.3em] mb-4">
                    Our Expertise
                </h2>
                <h3 className="font-display text-5xl md:text-7xl">
                    Capabilities
                </h3>
            </div>

            <div className="flex flex-col border-t border-white/10">
                {services.map((service) => (
                    <motion.div
                        key={service.id}
                        initial={{ opacity: 0.5 }}
                        whileHover={{
                            opacity: 1,
                            backgroundColor: 'rgba(255,255,255,0.02)',
                        }}
                        onHoverStart={() => setHoveredService(service.id)}
                        onHoverEnd={() => setHoveredService(null)}
                        onClick={() => setSelectedService(service)}
                        className="group relative border-b border-white/10 py-16 md:py-24 transition-colors duration-500 cursor-hover flex flex-col md:flex-row justify-between md:items-center gap-6 select-none"
                    >
                        <div className="flex flex-col gap-2 relative z-10 pl-4 md:pl-10">
                            <span className="text-xs text-gray-500 font-mono">
                                0{service.id}
                            </span>
                            <h4 className="font-display text-4xl md:text-6xl transition-transform duration-500 group-hover:translate-x-4">
                                {service.title}
                            </h4>
                        </div>

                        <div className="md:w-1/3 relative z-10 pr-4 md:pr-10">
                            <p className="text-gray-400 mb-4">
                                {service.description}
                            </p>
                            <div className="flex gap-2 flex-wrap">
                                {service.tags.map((tag, i) => (
                                    <span
                                        key={i}
                                        className="text-xs border border-white/20 px-3 py-1 rounded-full text-gray-300"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="absolute right-10 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden md:block">
                            <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center">
                                <ArrowUpRight className="text-white w-5 h-5" />
                            </div>
                        </div>

                        {/* Hover Reveal Image Placeholder - simulated with gradient */}
                        <motion.div
                            className="absolute top-1/2 right-[20%] w-[300px] h-[200px] bg-gradient-to-r from-blue-900 to-purple-900 rounded-lg pointer-events-none opacity-0 blur-xl"
                            animate={{
                                opacity:
                                    hoveredService === service.id ? 0.4 : 0,
                                scale: hoveredService === service.id ? 1 : 0.8,
                                rotate: hoveredService === service.id ? -5 : 0,
                            }}
                            style={{ translateY: '-50%' }}
                            transition={{ duration: 0.4 }}
                        />
                    </motion.div>
                ))}
            </div>

            {/* Modern Detail Popup */}
            <AnimatePresence>
                {selectedService && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedService(null)}
                            className="fixed inset-0 bg-black/80 backdrop-blur-md z-[60] cursor-pointer"
                        />

                        {/* Modal Container */}
                        <motion.div
                            initial={{ opacity: 0, y: 100, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 100, scale: 0.95 }}
                            transition={{
                                duration: 0.5,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            className="fixed inset-0 z-[70] flex items-center justify-center pointer-events-none p-4 md:p-10"
                        >
                            <div className="bg-[#0a0a0a] w-full max-w-4xl max-h-[90vh] overflow-y-auto pointer-events-auto border border-white/10 rounded-2xl shadow-2xl relative flex flex-col md:flex-row">
                                {/* Close Button */}
                                <button
                                    onClick={() => setSelectedService(null)}
                                    className="absolute top-6 right-6 z-20 p-2 rounded-full bg-white/5 hover:bg-white hover:text-black transition-colors border border-white/10 cursor-hover"
                                >
                                    <X className="w-5 h-5" />
                                </button>

                                {/* Left: Visual/Title */}
                                <div className="w-full md:w-2/5 bg-white/5 p-10 flex flex-col justify-between relative overflow-hidden">
                                    <div className="absolute inset-0 opacity-20 bg-gradient-to-br from-blue-900 via-purple-900 to-black" />
                                    <div className="relative z-10">
                                        <span className="text-6xl md:text-8xl font-display text-white/10 absolute -top-4 -left-4">
                                            0{selectedService.id}
                                        </span>
                                        <div className="mt-20">
                                            <h2 className="text-4xl md:text-5xl font-display mb-4 leading-none">
                                                {selectedService.title}
                                            </h2>
                                            <div className="flex flex-wrap gap-2 mt-4">
                                                {selectedService.tags.map(
                                                    (tag, i) => (
                                                        <span
                                                            key={i}
                                                            className="text-[10px] uppercase tracking-wider border border-white/20 px-2 py-1 rounded text-gray-400"
                                                        >
                                                            {tag}
                                                        </span>
                                                    )
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Right: Content */}
                                <div className="w-full md:w-3/5 p-10 bg-[#0a0a0a]">
                                    <h3 className="text-sm text-gray-500 uppercase tracking-widest mb-6">
                                        Service Details
                                    </h3>

                                    <p className="text-gray-300 text-lg leading-relaxed mb-10 font-light">
                                        {selectedService.details}
                                    </p>

                                    <div className="space-y-6">
                                        <h4 className="text-white font-display text-xl">
                                            Key Features
                                        </h4>
                                        <ul className="space-y-4">
                                            {selectedService.features.map(
                                                (feature, i) => (
                                                    <li
                                                        key={i}
                                                        className="flex items-center gap-4 text-gray-400"
                                                    >
                                                        <div className="w-6 h-6 rounded-full bg-accent-color/10 flex items-center justify-center shrink-0">
                                                            <Check className="w-3 h-3 text-accent-color" />
                                                        </div>
                                                        <span className="text-sm">
                                                            {feature}
                                                        </span>
                                                    </li>
                                                )
                                            )}
                                        </ul>
                                    </div>

                                    <div className="mt-12 pt-8 border-t border-white/10">
                                        <Link
                                            href="/contact"
                                            className="flex items-center gap-4 group cursor-hover"
                                        >
                                            <span className="uppercase tracking-widest text-xs group-hover:text-accent-color transition-colors">
                                                Start a project
                                            </span>
                                            <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-accent-color group-hover:border-accent-color group-hover:text-black transition-all">
                                                <ArrowUpRight className="w-4 h-4" />
                                            </div>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Services;
