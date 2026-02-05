'use client';
import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const projects = [
    'Alkebulan Technology',
    'Alkebulan Technology',
    'Alkebulan Technology',
    'Alkebulan Technology',
    'Alkebulan Technology',
    'Alkebulan Technology',
    'Alkebulan Technology',
    'Alkebulan Technology',
];

const WorkMarquee: React.FC = () => {
    return (
        <section className="py-20 uppercase flex flex-col items-center overflow-hidden bg-[#050505]">
            <div className="relative flex flex-col gap-10">
                <div className="-rotate-2 scale-110">
                    <motion.div
                        className="flex whitespace-nowrap gap-10"
                        animate={{ x: [0, -1000] }}
                        transition={{
                            x: {
                                repeat: Infinity,
                                repeatType: 'loop',
                                duration: 20,
                                ease: 'linear',
                            },
                        }}
                    >
                        {[...projects, ...projects].map((project, index) => (
                            <div
                                key={index}
                                className="group flex items-center gap-10 cursor-hover"
                            >
                                <h2 className="font-display text-8xl md:text-[10rem] text-transparent text-outline transition-all duration-500">
                                    {project}
                                </h2>
                                <div className="w-4 h-4 md:w-8 md:h-8 bg-white rounded-full" />
                            </div>
                        ))}
                    </motion.div>
                </div>

                <div className="rotate-2 scale-110 -mt-12.5 opacity-50">
                    <motion.div
                        className="flex whitespace-nowrap gap-10"
                        animate={{ x: [-1000, 0] }}
                        transition={{
                            x: {
                                repeat: Infinity,
                                repeatType: 'loop',
                                duration: 25,
                                ease: 'linear',
                            },
                        }}
                    >
                        {[...projects, ...projects]
                            .reverse()
                            .map((project, index) => (
                                <div
                                    key={index}
                                    className="group flex items-center gap-10 cursor-hover"
                                >
                                    <h2 className="font-display text-8xl md:text-[10rem] text-transparent text-outline bg-white bg-clip-text transition-all duration-500">
                                        {project}
                                    </h2>
                                    <div className="w-4 h-4 md:w-8 md:h-8 bg-gray-600 rounded-full" />
                                </div>
                            ))}
                    </motion.div>
                </div>
            </div>
            <div className="py-20 flex justify-center bg-bg">
                <Link
                    href="/blog"
                    className="px-8 py-4 border border-bg-up bg-bg-up Capitalize rounded-lg tracking-wider text-sm hover:bg-white hover:text-black transition-colors cursor-hover"
                >
                    Read our Journal
                </Link>
            </div>
        </section>
    );
};

export default WorkMarquee;
