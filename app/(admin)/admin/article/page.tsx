'use client';

import DashboardFooter from '@/components/admin/dashboardFooter';
import {
    Calendar,
    Check,
    Filter,
    LoaderCircle,
    Pencil,
    PlusCircle,
    Search,
    Trash2,
} from 'lucide-react';
import DashboardHeading from '@/components/admin/DashboardHeading';
import Link from 'next/link';
import { useActionState, useEffect, useState, useTransition } from 'react';
import { News } from '@/type/data';
import { softDelete } from '@/actions/newsAction';
import { supabase } from '@/lib/supabase-client';

export default function Page() {
    const [state, action, isPending] = useActionState(softDelete, undefined);
    const [news, setNews] = useState<News[]>();
    const [loading, setTransition] = useTransition();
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
            setTransition(async () => {
                try {
                    const { data: posts } = await supabase
                        .from('news')
                        .select('*,category(label),users(email)')
                        .order('created_at', { ascending: false });
                    setNews(posts || []);
                    console.log(posts);
                } catch (error) {
                    throw error;
                }
            });
        };
        getData();
    }, []);
    return (
        <div className="flex-1 flex flex-col min-h-screen overflow-auto">
            <div className="flex-1 p-6 lg:p-8">
                <div className="max-w-7xl h-full mx-auto space-y-8">
                    {/* Page Header */}
                    <DashboardHeading
                        heading="Our Articles"
                        subHeading="Discover our articles"
                    >
                        <div className="flex items-center">
                            <Link
                                href="/admin/article/create"
                                className="px-3 py-1.5 text-xs font-medium text-white bg-gray-900 border border-gray-900 rounded shadow-xs hover:bg-gray-800 transition-colors flex items-center gap-2"
                            >
                                <PlusCircle width={14} />
                                New
                            </Link>
                        </div>
                    </DashboardHeading>
                    <div className="flex flex-col md:flex-row gap-4 mb-6 justify-between items-start md:items-center">
                        {/* Barre de recherche */}
                        <div className="relative w-full md:w-80 group">
                            <Search
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-gray-600 transition-colors"
                                size={18}
                                strokeWidth={1.5}
                            />
                            <input
                                type="text"
                                placeholder="Search articles..."
                                className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-100 focus:bg-white focus:border-gray-300 transition-all placeholder:text-gray-400"
                            />
                        </div>

                        {/* Filtres */}
                        <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 no-scrollbar">
                            <button className="flex items-center gap-2 px-3 py-1.5 bg-white border border-gray-200 rounded-md text-xs font-medium text-gray-600 hover:text-gray-900 hover:border-gray-300 transition-colors whitespace-nowrap">
                                <Filter size={14} strokeWidth={2} />
                                Filter
                            </button>
                            <div className="h-4 w-px bg-gray-200 mx-1 shrink-0"></div>
                            <button className="px-3 py-1.5 rounded-md text-xs font-medium text-gray-900 bg-gray-100 transition-colors whitespace-nowrap">
                                All
                            </button>
                            <button className="px-3 py-1.5 rounded-md text-xs font-medium text-gray-500 hover:text-gray-900 hover:bg-gray-50 transition-colors whitespace-nowrap">
                                Published
                            </button>
                            <button className="px-3 py-1.5 rounded-md text-xs font-medium text-gray-500 hover:text-gray-900 hover:bg-gray-50 transition-colors whitespace-nowrap">
                                Deleted
                            </button>
                        </div>
                    </div>

                    {/* Table Container */}
                    <div className="w-full bg-white border border-gray-200 h-fit rounded-xl shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full whitespace-nowrap text-left min-w-200">
                                <thead className="bg-gray-50/50 border-b border-gray-100">
                                    <tr>
                                        <th className="py-3 pl-4 pr-3 w-10">
                                            <label className="flex items-center justify-center cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    className="hidden peer"
                                                />
                                                <div className="w-4 h-4 border border-gray-300 rounded bg-white flex items-center justify-center transition-all peer-checked:bg-blue-600 peer-checked:border-blue-600 hover:border-gray-400">
                                                    <Check
                                                        className="text-white hidden peer-checked:block"
                                                        size={12}
                                                        strokeWidth={3}
                                                    />
                                                </div>
                                            </label>
                                        </th>
                                        <th className="py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wide">
                                            Article
                                        </th>
                                        <th className="py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wide">
                                            Status
                                        </th>
                                        <th className="py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wide">
                                            Author
                                        </th>
                                        <th className="py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wide">
                                            Date
                                        </th>
                                        <th className="py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wide text-right">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {loading ? (
                                        <tr className="group hover:bg-gray-50/80 transition-colors">
                                            <td
                                                colSpan={6}
                                                className="py-8 w-full bg-zinc-100"
                                            >
                                                <div className="flex justify-center items-center">
                                                    <LoaderCircle
                                                        height={48}
                                                        width={48}
                                                        className="text-zinc-400 animate-spin"
                                                    />
                                                </div>
                                            </td>
                                        </tr>
                                    ) : (
                                        news &&
                                        news.map((item, index) => (
                                            <tr
                                                key={index}
                                                className="group hover:bg-gray-50/80 transition-colors"
                                            >
                                                <td className="py-3 pl-4 pr-3 align-middle">
                                                    <label className="flex items-center justify-center cursor-pointer">
                                                        <input
                                                            type="checkbox"
                                                            className="hidden peer"
                                                        />
                                                        <div className="w-4 h-4 border border-gray-300 rounded bg-white flex items-center justify-center transition-all peer-checked:bg-blue-600 peer-checked:border-blue-600 hover:border-gray-400">
                                                            <Check
                                                                className="text-white hidden peer-checked:block"
                                                                size={12}
                                                                strokeWidth={3}
                                                            />
                                                        </div>
                                                    </label>
                                                </td>
                                                <td className="py-3 px-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="relative w-12 h-9 rounded-md overflow-hidden border border-gray-100 flex-shrink-0 bg-gray-100">
                                                            <img
                                                                src={
                                                                    item.image_url
                                                                }
                                                                alt="Thumbnail"
                                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                                            />
                                                        </div>
                                                        <div className="flex flex-col gap-0.5">
                                                            <span className="text-sm font-medium text-gray-900 group-hover:text-black transition-colors">
                                                                {item.title}
                                                            </span>
                                                            <span className="text-xs text-gray-500 font-normal">
                                                                {
                                                                    item
                                                                        .category
                                                                        .label
                                                                }
                                                            </span>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="py-3 px-4 capitalize align-middle">
                                                    <span
                                                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusStyles(item.status).container}`}
                                                    >
                                                        <span
                                                            className={`w-1.5 h-1.5 rounded-full ${getStatusStyles(item.status).dot}`}
                                                        ></span>
                                                        {item.status.toLowerCase()}
                                                    </span>
                                                </td>
                                                <td className="py-3 px-4 align-middle">
                                                    <div className="flex items-center gap-1">
                                                        <div className="w-5 h-5 uppercase rounded-full bg-orange-100 border border-orange-200 flex items-center justify-center text-[9px] font-medium text-orange-700">
                                                            {item.users.email.substring(
                                                                0,
                                                                2
                                                            )}
                                                        </div>
                                                        <span className="text-sm text-gray-600">
                                                            {item.users.email}
                                                        </span>
                                                    </div>
                                                </td>
                                                <td className="py-3 px-4 align-middle">
                                                    <div className="flex items-center gap-1.5 text-gray-500">
                                                        <Calendar
                                                            size={14}
                                                            strokeWidth={1.5}
                                                        />
                                                        <span className="text-sm">
                                                            {new Date(
                                                                item.created_at
                                                            ).toLocaleDateString(
                                                                'en-US',
                                                                {
                                                                    month: 'short',
                                                                    day: 'numeric',
                                                                    year: 'numeric',
                                                                }
                                                            )}
                                                        </span>
                                                    </div>
                                                </td>
                                                <td className="py-3 px-4 align-middle text-right">
                                                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                        <Link
                                                            href={`/admin/article/${item.id}`}
                                                            className="flex items-center justify-center w-7 h-7 rounded text-gray-500 hover:text-gray-900 hover:bg-gray-100 transition-all"
                                                        >
                                                            <Pencil
                                                                size={15}
                                                                strokeWidth={
                                                                    1.5
                                                                }
                                                            />
                                                        </Link>
                                                        <button
                                                            form="delete"
                                                            type="submit"
                                                            className="flex items-center justify-center w-7 h-7 rounded text-gray-500 hover:text-red-600 hover:bg-red-50 transition-all"
                                                        >
                                                            {isPending ? (
                                                                <LoaderCircle
                                                                    size={15}
                                                                    strokeWidth={
                                                                        1.5
                                                                    }
                                                                    className="animate-spin"
                                                                />
                                                            ) : (
                                                                <Trash2
                                                                    size={15}
                                                                    strokeWidth={
                                                                        1.5
                                                                    }
                                                                />
                                                            )}
                                                        </button>
                                                    </div>
                                                    <form
                                                        action={action}
                                                        id="delete"
                                                    >
                                                        <input
                                                            type="hidden"
                                                            name="id"
                                                            value={item.id}
                                                        />
                                                        <input
                                                            type="hidden"
                                                            name="userId"
                                                            value={item.user_id}
                                                        />
                                                    </form>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Footer Pagination */}
                        <div className="border-t border-gray-100 bg-gray-50/50 p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                            <span className="text-xs text-gray-500">
                                Showing 1-4 of 24 articles
                            </span>
                            <div className="flex items-center gap-2">
                                <button
                                    className="px-3 py-1 border border-gray-200 rounded text-xs text-gray-500 hover:bg-white hover:text-gray-900 transition-colors disabled:opacity-50"
                                    disabled
                                >
                                    Previous
                                </button>
                                <button className="px-3 py-1 border border-gray-200 rounded text-xs text-gray-500 hover:bg-white hover:text-gray-900 transition-colors">
                                    Next
                                </button>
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
}
