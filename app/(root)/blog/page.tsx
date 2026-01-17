'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { BlogPost } from '@/type/services';

const posts: BlogPost[] = [
    {
        id: 1,
        title: 'The Future of WebGL in Corporate Identity',
        category: 'Design',
        date: 'OCT 12, 2024',
        image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop',
        excerpt:
            'Why 3D experiences are becoming the new standard for luxury tech brands.',
        size: 'large',
    },
    {
        id: 2,
        title: 'Smart Contracts Auditing 101',
        category: 'Blockchain',
        date: 'SEP 28, 2024',
        image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=1000&auto=format&fit=crop',
        excerpt: 'Security first approaches in DeFi development.',
        size: 'small',
    },
    {
        id: 3,
        title: 'Kinetic Typography Trends',
        category: 'Typography',
        date: 'SEP 15, 2024',
        image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1000&auto=format&fit=crop',
        excerpt: 'Moving type is more than just an aesthetic choice.',
        size: 'small',
    },
    {
        id: 4,
        title: 'AI in Creative Workflows',
        category: 'Artificial Intelligence',
        date: 'AUG 30, 2024',
        image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1000&auto=format&fit=crop',
        excerpt: 'How we utilize LLMs to accelerate development cycles.',
        size: 'small',
    },
    {
        id: 5,
        title: 'Sustainable Digital Footprints',
        category: 'Green Tech',
        date: 'AUG 10, 2024',
        image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop',
        excerpt: 'Optimizing code for lower energy consumption.',
        size: 'small',
    },
];

const Blog: React.FC = () => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="pt-32 pb-20 px-6 md:px-20 bg-[#050505] min-h-screen"
        >
            <div className="mb-16">
                <h1 className="font-display text-6xl md:text-9xl mb-6">
                    JOURNAL
                </h1>
                <p className="text-gray-400 max-w-xl uppercase tracking-widest text-sm">
                    Insights from the bleeding edge of technology and design.
                </p>
            </div>

            {/* Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[400px]">
                {posts.map((post, index) => (
                    <motion.div
                        key={post.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 + 0.3 }}
                        className={`group relative overflow-hidden bg-white/5 border border-white/10 cursor-hover ${post.size === 'large' ? 'md:col-span-2 md:row-span-2' : ''}`}
                    >
                        <div className="absolute inset-0 z-0">
                            <img
                                src={post.image}
                                alt={post.title}
                                className="w-full h-full object-cover opacity-60 group-hover:opacity-40 group-hover:scale-105 transition-all duration-700 filter grayscale group-hover:grayscale-0"
                            />
                            <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent" />
                        </div>

                        <div className="absolute bottom-0 left-0 w-full p-8 md:p-10 z-10 flex flex-col justify-end h-full">
                            <div className="flex justify-between items-start mb-4">
                                <span className="text-xs font-mono text-accent-color border border-accent-color/30 px-2 py-1 rounded bg-black/50 backdrop-blur-md">
                                    {post.category}
                                </span>
                                <span className="text-xs text-gray-400 font-mono">
                                    {post.date}
                                </span>
                            </div>

                            <h2
                                className={`${post.size === 'large' ? 'text-3xl md:text-5xl' : 'text-2xl'} font-display leading-tight mb-4 group-hover:translate-x-2 transition-transform duration-300`}
                            >
                                {post.title}
                            </h2>

                            {post.size === 'large' && (
                                <p className="text-gray-300 max-w-lg mb-6 line-clamp-2 md:line-clamp-none">
                                    {post.excerpt}
                                </p>
                            )}

                            <div className="w-full h-px bg-white/20 mt-2 relative overflow-hidden">
                                <div className="absolute top-0 left-0 w-full h-full bg-white -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
};

export default Blog;
