'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { PodcastEpisode } from '@/type/services';
import { Play, Pause } from 'lucide-react';

const episodes: PodcastEpisode[] = [
    {
        id: 1,
        title: 'Designing for the Metaverse',
        duration: '45:20',
        guest: 'Zara Void',
        topic: 'Spatial UI',
        image: 'https://images.unsplash.com/photo-1614728263952-84ea256f9679?q=80&w=1000&auto=format&fit=crop',
    },
    {
        id: 2,
        title: 'The Death of Flat Design',
        duration: '38:15',
        guest: 'Kai Zen',
        topic: 'Visual Trends',
        image: 'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?q=80&w=1000&auto=format&fit=crop',
    },
    {
        id: 3,
        title: 'Web3 Utility Beyond Hype',
        duration: '52:00',
        guest: 'Satoshi N.',
        topic: 'Blockchain',
        image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=1000&auto=format&fit=crop',
    },
    {
        id: 4,
        title: 'AI vs Creative Directors',
        duration: '41:30',
        guest: 'Bot 001',
        topic: 'Artificial Intelligence',
        image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1000&auto=format&fit=crop',
    },
];

const Podcast: React.FC = () => {
    const [isPlaying, setIsPlaying] = useState<number | null>(null);

    const togglePlay = (id: number) => {
        if (isPlaying === id) {
            setIsPlaying(null);
        } else {
            setIsPlaying(id);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="pt-32 pb-20 px-6 md:px-20 bg-[#050505] min-h-screen"
        >
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-white/10 pb-10">
                <div>
                    <h1 className="font-display text-6xl md:text-9xl mb-2">
                        VOICES
                    </h1>
                    <h2 className="font-display text-4xl md:text-6xl text-outline text-transparent">
                        OF TECH
                    </h2>
                </div>
                <p className="text-right text-gray-500 uppercase tracking-widest text-xs mt-6 md:mt-0">
                    Listen to the architects
                    <br />
                    of the digital future.
                </p>
            </div>

            {/* Featured Player with Visualizer */}
            <div className="relative w-full h-[400px] md:h-[500px] bg-white/5 rounded-2xl overflow-hidden mb-20 border border-white/10 group">
                <div className="absolute inset-0">
                    <img
                        src={episodes[0].image}
                        alt="Latest Episode"
                        className="w-full h-full object-cover opacity-40 blur-sm"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent" />
                </div>

                <div className="absolute inset-0 flex flex-col justify-center px-10 md:px-20">
                    <span className="text-accent-color uppercase tracking-[0.3em] text-xs mb-4">
                        Latest Episode
                    </span>
                    <h3 className="font-display text-5xl md:text-7xl mb-12 max-w-2xl">
                        {episodes[0].title}
                    </h3>

                    <button
                        onClick={() => togglePlay(episodes[0].id)}
                        className="w-16 h-16 md:w-20 md:h-20 bg-white text-black rounded-full flex items-center justify-center hover:scale-110 transition-transform cursor-hover"
                    >
                        {isPlaying === episodes[0].id ? (
                            <Pause fill="black" />
                        ) : (
                            <Play fill="black" className="ml-1" />
                        )}
                    </button>
                </div>

                {/* Audio Visualizer Animation */}
                <div className="absolute bottom-10 right-10 flex gap-1 h-32 items-end">
                    {[...Array(20)].map((_, i) => (
                        <motion.div
                            key={i}
                            className="w-2 md:w-3 bg-white/80"
                            animate={{
                                height:
                                    isPlaying === episodes[0].id
                                        ? ['20%', '80%', '40%', '100%', '30%']
                                        : '10%',
                            }}
                            transition={{
                                duration: 0.5,
                                repeat: Infinity,
                                repeatType: 'reverse',
                                delay: i * 0.05,
                                ease: 'linear',
                            }}
                        />
                    ))}
                </div>
            </div>

            {/* Episode List */}
            <div className="flex flex-col">
                {episodes.map((ep) => (
                    <motion.div
                        key={ep.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="flex items-center justify-between py-8 border-b border-white/10 hover:bg-white/5 px-4 transition-colors group cursor-hover"
                        onClick={() => togglePlay(ep.id)}
                    >
                        <div className="flex items-center gap-6 md:gap-10">
                            <span className="text-gray-600 font-mono text-sm">
                                0{ep.id}
                            </span>
                            <button className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                                {isPlaying === ep.id ? (
                                    <Pause size={16} />
                                ) : (
                                    <Play size={16} className="ml-1" />
                                )}
                            </button>
                            <div>
                                <h4 className="font-display text-xl md:text-3xl">
                                    {ep.title}
                                </h4>
                                <p className="text-xs text-gray-500 uppercase tracking-wider md:hidden mt-1">
                                    {ep.guest}
                                </p>
                            </div>
                        </div>

                        <div className="hidden md:flex gap-20 text-sm text-gray-400 uppercase tracking-widest">
                            <span className="w-32">Guest: {ep.guest}</span>
                            <span className="w-32">Topic: {ep.topic}</span>
                            <span>{ep.duration}</span>
                        </div>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
};

export default Podcast;
