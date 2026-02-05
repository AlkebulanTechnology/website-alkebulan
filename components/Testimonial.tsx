'use client';
import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { TestimonialItem } from '@/type/services';

const testimonials: TestimonialItem[] = [
    {
        id: 1,
        text: "They didn't just build a website; they forged a digital identity that speaks volumes.",
        author: 'Prince Leudjeu',
        role: 'CTO, Alkebulan',
    },
    {
        id: 2,
        text: "The attention to motion and physics is unlike anything we've seen in the agency space.",
        author: 'Jorvan Talom',
        role: 'Product designer, alkebulan',
    },
    {
        id: 3,
        text: 'Professional, mysterious, and incredibly talented. A tier above the rest.',
        author: 'Marcus Thorne',
        role: 'Founder, BlackBox',
    },
    {
        id: 4,
        text: 'Performance is key, and alkebulan delivered a lightning fast experience.',
        author: 'Elena Rodriguez',
        role: 'Product Lead',
    },
];

const Testimonials: React.FC = () => {
    const carouselRef = useRef<HTMLDivElement>(null);

    return (
        <section className="py-24  bg-[#050505] overflow-hidden">
            <div className="flex px-6 md:px-20 justify-between items-end mb-16">
                <div>
                    <h2 className="text-sm text-gray-500 uppercase tracking-[0.3em] mb-4">
                        Testimonials
                    </h2>
                    <h3 className="font-display text-4xl md:text-5xl">
                        Voices of Partners
                    </h3>
                </div>
                <div className="hidden md:block text-xs uppercase border border-white/20 px-4 py-2 rounded-full animate-pulse">
                    Drag to explore
                </div>
            </div>

            <motion.div
                ref={carouselRef}
                className="cursor-grab active:cursor-grabbing overflow-hidden md:mask-x-from-70% lg:mask-x-from-70% md:mask-x-to-90% lg:mask-x-to-90% "
            >
                <motion.div
                    drag="x"
                    dragConstraints={{ right: 0, left: -1000 }}
                    className="flex gap-8"
                >
                    {[...testimonials, ...testimonials].map((item, index) => (
                        <motion.div
                            key={index}
                            className="min-w-[300px] md:min-w-[500px] bg-white/5 border border-white/10 p-6 md:p-8 backdrop-blur-sm select-none hover:bg-white/10 transition-colors"
                        >
                            <span className="text-6xl text-white/20 font-serif">
                                &quot;
                            </span>
                            <p className="text-xl md:text-2xl font-light leading-relaxed mb-8">
                                {item.text}
                            </p>
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 bg-gradient-to-tr from-gray-700 to-gray-500 rounded-full" />
                                <div>
                                    <h4 className="font-bold text-white">
                                        {item.author}
                                    </h4>
                                    <p className="text-sm text-gray-500 uppercase tracking-wider">
                                        {item.role}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </motion.div>
        </section>
    );
};

export default Testimonials;
