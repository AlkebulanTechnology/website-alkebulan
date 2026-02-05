'use client';
import {
    ArrowDownRight,
    ArrowUpRight,
    Clock2,
    Handbag,
    LoaderCircle,
    PlayCircle,
    PlusCircle,
    UsersIcon,
} from 'lucide-react';
import DashboardFooter from '@/components/admin/dashboardFooter';
import DashboardHeading from '@/components/admin/DashboardHeading';
import Link from 'next/link';
import { useEffect, useState, useTransition } from 'react';
import { News, YouTubePlaylistItem } from '@/type/data';
import { supabase } from '@/lib/supabase-client';

const DashboardPage = () => {
    const [news, setNews] = useState<News[]>();
    const [loading, setLoading] = useState(false);
    const [pending, seTransition] = useTransition();
    const [podcasts, setPodcasts] = useState<YouTubePlaylistItem[]>();
    const getStatusStyles = (status: string) => {
        switch (status) {
            case 'PUBLISHED':
                return {
                    container: 'bg-green-50 text-green-700 border-green-100',
                    dot: 'bg-green-500',
                };
            case 'DELETED':
                return {
                    container: 'bg-red-50 text-red-700 border-red-100',
                    dot: 'bg-red-500',
                };
            default: // DRAFT
                return {
                    container: 'bg-amber-50 text-amber-700 border-amber-100',
                    dot: 'bg-amber-500',
                };
        }
    };
    useEffect(() => {
        const getData = async () => {
            try {
                seTransition(async () => {
                    const { data: posts, error } = await supabase
                        .from('news')
                        .select('*')
                        .order('created_at', { ascending: false })
                        .limit(4);
                    setNews(posts || []);
                });
            } catch (error) {
                throw error;
            }
        };
        function getPodcast(url: string) {
            setLoading(true);
            fetch(url)
                .then((res) => res.json())
                .then((data) => {
                    console.log(data.items);
                    setPodcasts(data.items);
                })
                .finally(() => setLoading(false));
        }
        getPodcast(
            'https://youtube.googleapis.com/youtube/v3/playlistItems?part=snippet&maxResults=4&playlistId=UUHyNFc80T6_B3Po6RieaXuw&key=AIzaSyDZo5TlhTzMoHUj502lq271K5xLKvydZwM'
        );
        getData();
    }, []);

    return (
        <div className="flex-1 flex flex-col min-h-screen overflow-auto">
            <div className="flex-1 p-6 lg:p-8">
                <div className="max-w-7xl h-full mx-auto space-y-8">
                    {/* Page Header */}
                    <DashboardHeading
                        heading="Current results"
                        subHeading="Latest results for 30 last days"
                    >
                        <div className="flex items-center gap-2">
                            <Link
                                href="/admin/article/create"
                                className="px-3 py-1.5 text-xs font-medium text-white bg-gray-900 border border-gray-900 rounded shadow-xs hover:bg-gray-800 transition-colors flex items-center gap-2"
                            >
                                <PlusCircle width={14} />
                                New
                            </Link>
                        </div>
                    </DashboardHeading>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {/* Metric 1 */}
                        <div className="p-5 bg-white rounded-lg border border-zinc-200 shadow-xs flex flex-col justify-between h-32 hover:border-gray-300 transition-colors cursor-default">
                            <div className="flex justify-between items-start">
                                <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                                    Post interactions
                                </span>
                                <UsersIcon
                                    width={18}
                                    className="text-gray-400"
                                />
                            </div>
                            <div>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-2xl font-semibold text-gray-900 tracking-tight tabular-nums">
                                        24,592
                                    </span>
                                    <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded flex items-center gap-0.5">
                                        <ArrowUpRight width={10} />
                                        12%
                                    </span>
                                </div>
                                {/* Mini Progress Bar/Sparkline simulation */}
                                <div className="w-full h-1 bg-gray-100 rounded-full mt-3 overflow-hidden">
                                    <div className="h-full bg-gray-900 w-[65%] rounded-full"></div>
                                </div>
                            </div>
                        </div>

                        {/* Metric 2 */}
                        <div className="p-5 bg-white rounded-lg border border-zinc-200 shadow-xs flex flex-col justify-between h-32 hover:border-gray-300 transition-colors cursor-default">
                            <div className="flex justify-between items-start">
                                <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                                    Most viewed
                                </span>
                                <Clock2 width={18} className="text-gray-400" />
                            </div>
                            <div>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-2xl font-semibold text-gray-900 tracking-tight tabular-nums">
                                        12, 700
                                    </span>
                                    <span className="text-xs font-medium text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded flex items-center gap-0.5">
                                        20%
                                    </span>
                                </div>
                                <div className="w-full h-1 bg-gray-100 rounded-full mt-3 overflow-hidden">
                                    <div className="h-full bg-gray-400 w-[42%] rounded-full"></div>
                                </div>
                            </div>
                        </div>

                        {/* Metrics 3 */}
                        <div className="p-5 bg-white rounded-lg border border-zinc-200 shadow-xs flex flex-col justify-between h-32 hover:border-gray-300 transition-colors cursor-default">
                            <div className="flex justify-between items-start">
                                <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                                    Podcast available
                                </span>
                                <Handbag
                                    height={18}
                                    className="text-gray-400"
                                />
                            </div>
                            <div>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-2xl font-semibold text-gray-900 tracking-tight tabular-nums">
                                        2.4%
                                    </span>
                                    <span className="text-xs font-medium text-rose-600 bg-rose-50 px-1.5 py-0.5 rounded flex items-center gap-0.5">
                                        <ArrowDownRight width={10} />
                                        0.8%
                                    </span>
                                </div>
                                <div className="w-full h-1 bg-gray-100 rounded-full mt-3 overflow-hidden">
                                    <div className="h-full bg-emerald-500 w-[78%] rounded-full"></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Main grid Layout */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-4">
                        {/* Content table(Left)  */}
                        <div className="lg:col-span-2 flex flex-col gap-4">
                            <div className="flex items-center justify-between px-1">
                                <h2 className="text-base font-medium text-gray-900">
                                    Publications récentes
                                </h2>
                                <Link
                                    href="/admin/article"
                                    className="text-xs font-medium text-gray-500 hover:text-gray-900 transition-colors"
                                >
                                    Tout voir
                                </Link>
                            </div>

                            <div className="bg-white border border-zinc-200 rounded-lg shadow-xs overflow-hidden">
                                <table className="w-full text-left">
                                    <thead className="bg-gray-50/50 border-b border-zinc-200">
                                        <tr>
                                            <th className="px-5 py-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider w-5/12">
                                                Article
                                            </th>
                                            <th className="px-5 py-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider text-right">
                                                Auteur
                                            </th>
                                            <th className="px-5 py-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider text-right">
                                                État
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        {/* Row 1 */}
                                        {!pending ? (
                                            news ? (
                                                news.map((item, key) => (
                                                    <tr
                                                        key={key}
                                                        className="group hover:bg-gray-50 w-full transition-colors"
                                                    >
                                                        <td className="px-5 py-3">
                                                            <div className="flex flex-col">
                                                                <span className="text-sm font-medium text-gray-900 group-hover:text-blue-600 transition-colors">
                                                                    {item.title}
                                                                </span>
                                                                <span className="text-xs text-gray-500 mt-0.5">
                                                                    {
                                                                        item
                                                                            .category
                                                                            .label
                                                                    }
                                                                </span>
                                                            </div>
                                                        </td>
                                                        <td className="px-5 py-3 text-right">
                                                            <div className="flex items-center justify-end gap-2">
                                                                <div className="w-6 h-6 uppercase rounded-full bg-blue-100 text-blue-600 text-[10px] font-bold flex items-center justify-center border border-white ring-1 ring-gray-100">
                                                                    {item.users.email.substring(
                                                                        0,
                                                                        2
                                                                    )}
                                                                </div>
                                                            </div>
                                                        </td>
                                                        <td className="px-5 py-3 capitalize text-right">
                                                            <span
                                                                className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium ${getStatusStyles(item.status).container} border`}
                                                            >
                                                                {item.status.toLowerCase()}
                                                            </span>
                                                        </td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr className="group mx-auto w-full">
                                                    <td
                                                        colSpan={3}
                                                        className="py-8 mx-auto text-center"
                                                    >
                                                        <div className="flex items-center flex-col gap-2">
                                                            <span className="text-sm text-zinc-600">
                                                                No article yet
                                                            </span>
                                                            <Link
                                                                href="/admin/article/create"
                                                                className="px-3 py-1.5 text-xs font-medium text-white bg-gray-900 border border-gray-900 rounded shadow-xs hover:bg-gray-800 transition-colors flex items-center gap-2"
                                                            >
                                                                <PlusCircle
                                                                    width={14}
                                                                />
                                                                Create a new
                                                                article
                                                            </Link>
                                                        </div>
                                                    </td>
                                                </tr>
                                            )
                                        ) : (
                                            <tr className="group mx-auto w-full">
                                                <td
                                                    colSpan={3}
                                                    className="py-8 mx-auto text-center"
                                                >
                                                    <div className="flex items-center flex-col gap-2">
                                                        <span className="text-sm text-zinc-600">
                                                            Please wait
                                                        </span>
                                                        <LoaderCircle
                                                            width={36}
                                                            height={36}
                                                            className="animate-spin text-zinc-400"
                                                        />
                                                    </div>
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Right Sidebar (Activity) */}
                        <div className="space-y-6">
                            {/* List Group */}
                            <div className="flex flex-col gap-4">
                                <h2 className="text-base font-medium text-gray-900 px-1">
                                    Podcasts Populaires
                                </h2>
                                {podcasts ? (
                                    <div className="bg-white border border-zinc-200 rounded-lg shadow-xs divide-y divide-gray-50">
                                        {podcasts?.map((podcast, index) => (
                                            <div
                                                key={index}
                                                className="p-3 flex items-center gap-3 hover:bg-gray-50 transition-colors group cursor-pointer"
                                            >
                                                <div
                                                    style={{
                                                        backgroundImage: `url(${podcast.snippet.thumbnails.maxres?.url})`,
                                                        backgroundRepeat:
                                                            'no-repeat',
                                                        backgroundPosition:
                                                            'center',
                                                        backgroundSize: 'cover',
                                                    }}
                                                    className="w-10 h-10 rounded flex items-center justify-center text-white group-hover:text-gray-900 group-hover:bg-gray-200 transition-colors"
                                                >
                                                    <PlayCircle width={20} />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <h3 className="text-sm font-medium text-gray-900 truncate">
                                                        Ep. 0{index + 1}:{' '}
                                                        {podcast.snippet.title}
                                                    </h3>
                                                    <p className="text-xs text-gray-500">
                                                        {new Date(
                                                            podcast.snippet
                                                                .publishedAt
                                                        ).toLocaleString(
                                                            'fr-FR'
                                                        )}
                                                    </p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="bg-white border h-55 border-zinc-200 rounded-lg flex justify-center items-center shadow-xs divide-y divide-gray-50">
                                        <LoaderCircle
                                            width={42}
                                            height={42}
                                            className="text-zinc-400 animate-spin"
                                        />
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="p-6">
                <DashboardFooter />
            </div>
        </div>
    );
};
export default DashboardPage;
