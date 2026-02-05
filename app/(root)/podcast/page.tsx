'use client';
import React, { useEffect, useState } from 'react';

import {
    Play,
    AudioWaveformIcon,
    Calendar1Icon,
    LoaderCircleIcon,
} from 'lucide-react';
import { YouTubePlaylistItem } from '@/type/data';

const Podcast: React.FC = () => {
    const [data, setData] = useState<YouTubePlaylistItem[]>();
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        function getData(url: string) {
            setLoading(true);
            fetch(url)
                .then((res) => res.json())
                .then((data) => {
                    console.log(typeof data.items);
                    setData(data.items);
                })
                .finally(() => setLoading(false));
        }
        getData(
            'https://youtube.googleapis.com/youtube/v3/playlistItems?part=snippet&maxResults=15&playlistId=UUHyNFc80T6_B3Po6RieaXuw&key=AIzaSyDZo5TlhTzMoHUj502lq271K5xLKvydZwM'
        );
    }, []);

    return (
        <div className="pt-32 pb-20 px-6 md:px-20 bg-[#050505] min-h-screen">
            <div className="flex max-sm:text-end flex-col md:flex-row justify-between items-end mb-16 border-b border-white/10 pb-10">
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
            {data?.[0] && (
                <div className="relative w-full h-100 md:h-125 bg-white/5 rounded-2xl overflow-hidden mb-20 border border-white/10 group">
                    <div className="absolute inset-0">
                        <img
                            src={data[0].snippet.thumbnails.maxres?.url}
                            alt="Latest Episode"
                            className="w-full h-full object-cover opacity-40 blur-sm"
                        />
                        <div className="absolute inset-0 bg-linear-to-r from-black via-black/50 to-transparent" />
                    </div>

                    <div className="absolute inset-0 flex flex-col justify-center px-10 md:px-20">
                        <span className="text-accent-color uppercase tracking-[0.3em] text-xs mb-4">
                            Latest Episode
                        </span>
                        <h3 className="font-display text-5xl md:text-7xl mb-12 max-w-2xl">
                            {data[0].snippet.title}
                        </h3>

                        <a
                            target="_blank"
                            href={`https://www.youtube.com/watch?v=${data[0].snippet.resourceId.videoId}`}
                            className="w-16 h-16 md:w-20 md:h-20 bg-white text-black rounded-full flex items-center justify-center hover:scale-110 transition-transform cursor-hover"
                        >
                            <Play fill="black" />
                        </a>
                    </div>
                </div>
            )}
            {/* Episode List */}
            <div className="flex flex-col gap-8 w-full h-fit py-8 border-t border-border-up">
                <div className="flex justify-start py-4">
                    <div className="flex flex-col gap-2">
                        <h2 className="text-3xl font-semibold">
                            Our recent episodes
                        </h2>
                        <p className="text-base text-zinc-400 leading-tight">
                            Discover our recent interviews in video on our
                            youtube platform
                        </p>
                    </div>
                </div>
                <div className="grid md:grid-cols-3 h-fit lg:grid-cols-3 gap-4 grid-cols-1">
                    {loading ? (
                        <div className="w-full h-full flex items-center justify-center">
                            <LoaderCircleIcon
                                width={72}
                                height={72}
                                className="animate-spin"
                            />
                        </div>
                    ) : (
                        data &&
                        data.map((item, index) => (
                            <a
                                target="_blank"
                                href={`https://www.youtube.com/watch?v=${item.snippet.resourceId.videoId}`}
                                key={index}
                                className="group relative h-105 rounded-4xl overflow-hidden border border-white/5 bg-neutral-900 cursor-pointer col-span-1"
                            >
                                {/* Background Image */}
                                <div className="absolute inset-0">
                                    <img
                                        src={
                                            item.snippet.thumbnails.maxres?.url
                                        }
                                        alt="Cover"
                                        className="w-full h-full object-fit opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700 ease-out grayscale group-hover:grayscale-0"
                                    />
                                    <div className="absolute inset-0 bg-linear-to-t from-black via-black/40 to-transparent"></div>
                                </div>

                                {/* Floating Player Status */}
                                <div className="absolute top-6 left-6 z-1">
                                    <div className="flex items-center gap-2 px-3 py-1.5 bg-black/40 backdrop-blur-md border border-white/10 rounded-full">
                                        <AudioWaveformIcon
                                            width={12}
                                            className="text-white text-xs"
                                        ></AudioWaveformIcon>
                                        <span className="text-[10px] font-medium text-white tracking-wide uppercase">
                                            EP. 0{index + 1}
                                        </span>
                                    </div>
                                </div>

                                {/* Content Overlay */}
                                <div className="absolute bottom-0 left-0 right-0 p-8 z-1 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                    <div className="flex items-start gap-4">
                                        <div className="max-w-lg">
                                            <h2 className="text-xl font-medium text-white leading-tight tracking-tight mb-3 group-hover:text-glow transition-all">
                                                {item.snippet.title}
                                            </h2>
                                            <p className="text-neutral-400 text-sm line-clamp-2 h-0 opacity-0 group-hover:h-auto group-hover:opacity-100 transition-all duration-500 delay-100">
                                                {item.snippet.description}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Tech Specs */}
                                    <div className="mt-8 pt-6 border-t border-white/10 flex items-center gap-6 text-[10px] text-neutral-500 font-mono opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-200">
                                        <span className="flex items-center gap-1.5">
                                            <Calendar1Icon
                                                width={12}
                                            ></Calendar1Icon>{' '}
                                            {new Date(
                                                item.snippet.publishedAt
                                            ).toLocaleDateString()}
                                        </span>
                                    </div>
                                </div>
                            </a>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default Podcast;
