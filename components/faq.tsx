'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';

const faqData = [
    {
        question: 'What differentiates Alkebulan from traditional agencies?',
        answer: "We don't just build websites; we engineer immersive digital ecosystems. Our focus on WebGL, motion physics, and deep aesthetics ensures your brand doesn't just exist, but dominates the digital space.",
    },
    {
        question: 'What is your typical project timeline?',
        answer: 'High-end digital products require precision. A typical immersive website project takes between 6 to 12 weeks, depending on the complexity of 3D assets and interaction logic.',
    },
    {
        question: 'Do you work with startups?',
        answer: 'Yes. We partner with visionary founders who are ready to disrupt their industries. We offer specific packages for Series A+ startups looking to make a massive impact.',
    },
    {
        question: 'How do you handle post-launch support?',
        answer: 'We offer comprehensive retainer packages that include server monitoring, content updates, and continuous performance optimization to keep your platform bleeding-edge.',
    },
];

const FAQ: React.FC = () => {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    const toggleIndex = (index: number) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <section className="py-24 px-6 md:px-20 bg-[#050505]">
            <div className="flex flex-col md:flex-row gap-16">
                <div className="md:w-1/3">
                    <h2 className="text-sm text-gray-500 uppercase tracking-[0.3em] mb-4">
                        Common Queries
                    </h2>
                    <h3 className="font-display text-5xl md:text-6xl mb-6">
                        FAQ
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                        Everything you need to know about our process, pricing,
                        and philosophy.
                    </p>
                </div>

                <div className="md:w-2/3">
                    {faqData.map((item, index) => (
                        <div
                            key={index}
                            className="border-b border-white/10 last:border-0"
                        >
                            <button
                                onClick={() => toggleIndex(index)}
                                className="w-full py-8 flex justify-between items-center text-left cursor-hover group"
                            >
                                <span className="font-display tracking-tight uppercase text-2xl md:text-3xl text-gray-300 group-hover:text-white transition-colors">
                                    {item.question}
                                </span>
                                <motion.div
                                    animate={{
                                        rotate: activeIndex === index ? 45 : 0,
                                    }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <Plus className="text-white w-6 h-6 md:w-8 md:h-8" />
                                </motion.div>
                            </button>

                            <AnimatePresence>
                                {activeIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{
                                            duration: 0.4,
                                            ease: [0.04, 0.62, 0.23, 0.98],
                                        }}
                                        className="overflow-hidden"
                                    >
                                        <p className="pb-8 text-gray-400 text-lg leading-relaxed max-w-2xl">
                                            {item.answer}
                                        </p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
