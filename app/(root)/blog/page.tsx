'use client';
import React, { useEffect, useState } from 'react';
import { BlogPost } from '@/type/services';

import { News } from '@/type/data';
import { supabase } from '@/lib/supabase-client';
import Link from 'next/link';

const Blog: React.FC = () => {
    const [articles, setArticles] = useState<News[]>();
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        getData();
    }, []);
    const getData = async () => {
        try {
            setLoading(true);
            const { data: posts } = await supabase
                .from('news')
                .select('*,category(label)')
                .neq('status', 'DELETED')
                .order('created_at', { ascending: false });
            setArticles(posts || []);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="pt-32 pb-20 px-6 md:px-20 bg-[#050505] min-h-screen">
            <div className="mb-16">
                <h1 className="font-display text-6xl md:text-9xl mb-6">
                    JOURNAL
                </h1>
                <p className="text-gray-400 max-w-xl uppercase tracking-widest text-sm">
                    Insights from the bleeding edge of technology, design...
                </p>
            </div>
            {/* Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[400px]">
                {articles?.map((post, index) => (
                    <Link
                        href={`/blog/${post.id}`}
                        key={index}
                        className={`group relative overflow-hidden bg-white/5 border border-white/10 cursor-hover ${index === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}
                    >
                        <div className="absolute inset-0 z-0">
                            <img
                                src={post.image_url}
                                alt={post.title}
                                className="w-full h-full object-cover opacity-60 group-hover:opacity-40 group-hover:scale-105 transition-all duration-700 filter grayscale group-hover:grayscale-0"
                            />
                            <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent" />
                        </div>

                        <div className="absolute bottom-0 left-0 w-full p-8 md:p-10 z-10 flex flex-col justify-end h-full">
                            <div className="flex justify-between items-start mb-4">
                                <span className="text-xs font-mono text-accent-color border border-accent-color/30 px-2 py-1 rounded bg-black/50 backdrop-blur-md">
                                    {post.category.label}
                                </span>
                                <span className="text-xs text-gray-400 font-mono">
                                    {new Date(
                                        post.created_at
                                    ).toLocaleDateString('en-US', {
                                        year: 'numeric',
                                        month: 'short',
                                        day: 'numeric',
                                    })}
                                </span>
                            </div>

                            <h2
                                className={`${index === 0 ? 'text-3xl md:text-5xl' : 'text-2xl'} font-display uppercase leading-tight mb-4 group-hover:translate-x-2 transition-transform duration-300`}
                            >
                                {post.title}
                            </h2>

                            {index === 0 && (
                                <div
                                    className="text-gray-200 max-w-lg mb-6 line-clamp-2"
                                    dangerouslySetInnerHTML={{
                                        __html: post.content,
                                    }}
                                />
                            )}

                            <div className="w-full h-px bg-white/20 mt-2 relative overflow-hidden">
                                <div className="absolute top-0 left-0 w-full h-full bg-white -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default Blog;
