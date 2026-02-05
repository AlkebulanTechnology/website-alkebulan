'use client';

import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase-client';
import { News } from '@/type/data';
import Link from 'next/link';
import { ArrowLeftIcon, Calendar1, Clock2, LinkIcon } from 'lucide-react';

export default function Page() {
    const params = useParams();
    const [post, setPost] = useState<News>();
    const [loading, setLoading] = useState(true);
    const id = params.id as string;

    useEffect(() => {
        const getData = async () => {
            setLoading(true);
            const { data } = await supabase
                .from('news')
                .select('*, category(label), users(email)')
                .eq('id', id)
                .single();
            setPost(data);
            setLoading(false);
        };
        getData();
    }, [id]);

    if (loading) {
        return (
            <div className="flex-1 w-full flex flex-col min-h-screen overflow-auto">
                <div className="w-180 py-8 min-h-screen flex flex-col gap-8 mx-auto">
                    <div className="flex mb-4 justify-between items-center w-full">
                        <div className="flex gap-3 items-center">
                            <div className="h-6 w-20 bg-bg-up animate-pulse rounded"></div>
                            <span className="text-sm text-zinc-600">/</span>
                            <div className="h-8 w-24 bg-bg-up animate-pulse rounded-full"></div>
                        </div>
                        <div className="h-4 w-32 bg-bg-up animate-pulse rounded"></div>
                    </div>
                    <div className="h-16 w-3/4 bg-bg-up animate-pulse rounded"></div>
                    <div className="flex justify-between items-center py-6 border-y border-bg-up">
                        <div className="flex items-center gap-2">
                            <div className="w-12 h-12 bg-bg-up animate-pulse rounded-full"></div>
                            <div className="flex flex-col gap-2">
                                <div className="h-4 w-32 bg-bg-up animate-pulse rounded"></div>
                                <div className="h-3 w-24 bg-bg-up animate-pulse rounded"></div>
                            </div>
                        </div>
                        <div className="w-12 h-12 bg-bg-up animate-pulse rounded-full"></div>
                    </div>
                    <div className="w-full h-120 bg-bg-up animate-pulse rounded-md"></div>
                    <div className="space-y-3">
                        <div className="h-4 w-full bg-bg-up animate-pulse rounded"></div>
                        <div className="h-4 w-full bg-bg-up animate-pulse rounded"></div>
                        <div className="h-4 w-3/4 bg-bg-up animate-pulse rounded"></div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="flex-1 w-full flex flex-col min-h-screen overflow-auto">
            <div className="w-180 py-8 min-h-screen flex flex-col gap-8 mx-auto">
                <div className="flex mb-4 justify-between items-center w-full">
                    <div className="flex gap-3 items-center">
                        <Link
                            href="/blog"
                            className="flex text-accent items-center gap-1"
                        >
                            <ArrowLeftIcon className="w-4 h-4" />
                            <p>Back</p>
                        </Link>
                        <span className="text-sm text-zinc-600">/</span>
                        <span className="text-sm rounded-full py-1 px-3 bg-bg-up border border-border-up text-zinc-200">
                            {post?.category.label}
                        </span>
                    </div>
                    <div className="flex gap-1 items-center">
                        <Clock2 className="text-zinc-600 w-3 h-3" />
                        <span className="text-sm text-zinc-400">
                            6 mins of reading
                        </span>
                    </div>
                </div>
                <h2 className="text-6xl font-bold">{post?.title}</h2>
                <div className="flex justify-between items-center py-6 border-y border-bg-up">
                    <div className="flex items-center gap-2">
                        <div className="w-12 aspect-square bg-red-200 rounded-full"></div>
                        <div className="flex flex-col gap-2">
                            <span className="text-base text-zinc-300 leading-none">
                                {post?.users.email}
                            </span>
                            <div className="flex items-center gap-1">
                                <Calendar1
                                    width={12}
                                    height={12}
                                    className="text-zinc-600"
                                />
                                <div className="text-xs text-zinc-500 leading-none">
                                    {new Date().toLocaleDateString('en-US', {
                                        year: 'numeric',
                                        month: 'short',
                                        day: 'numeric',
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>
                    <a
                        target="_blank"
                        href={`mailto:${post?.users.email}`}
                        className="bg-bg-up p-3 rounded-full border border-border-up"
                    >
                        <LinkIcon width={16} height={16} />
                    </a>
                </div>
                <picture className="w-full rounded-md h-120">
                    <img
                        src={post?.image_url}
                        alt="Flowers"
                        className="w-full h-full rounded-md object-cover object-center"
                    />
                </picture>
                <div
                    className="w-full h-fit post"
                    dangerouslySetInnerHTML={{ __html: post?.content }}
                />
            </div>
        </div>
    );
}
