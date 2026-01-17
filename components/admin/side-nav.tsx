import { FileText, LayoutDashboard, Mic, Settings } from 'lucide-react';
import Link from 'next/link';

export default function SideNav() {
    return (
        <div>
            <aside className="w-64 bg-white border-r border-zinc-200 flex flex-col justify-between md:flex h-full fixed left-0 top-0 z-10">
                <div>
                    <div className="h-16 flex items-center px-6 border-b border-zinc-100">
                        <span className="text-lg font-semibold uppercase tracking-tight text-zinc-900">
                            Alkebulan.
                        </span>
                    </div>

                    <nav className="p-4 space-y-1">
                        <Link
                            href="/admin/dashboard"
                            className="flex items-center gap-3 px-3 py-2 text-sm font-semibold text-zinc-500 rounded-md hover:bg-zinc-50 hover:text-zinc-900 transition-colors group"
                        >
                            <LayoutDashboard className="w-4 h-4 text-zinc-400 group-hover:text-zinc-800"></LayoutDashboard>
                            Tableau de bord
                        </Link>
                        <Link
                            href="/admin/articles"
                            aria-current="page"
                            className="flex items-center gap-3 px-3 py-2 text-sm font-semibold bg-zinc-100 text-zinc-900 rounded-md transition-colors"
                        >
                            <FileText className="w-4 h-4 text-zinc-800"></FileText>
                            Articles
                        </Link>
                        <Link
                            href="/admin/podcast"
                            className="flex items-center gap-3 px-3 py-2 text-sm font-semibold text-zinc-500 rounded-md hover:bg-zinc-50 hover:text-zinc-900 transition-colors group"
                        >
                            <Mic className="w-4 h-4 text-zinc-400 group-hover:text-zinc-800"></Mic>
                            Podcasts
                        </Link>
                    </nav>
                </div>

                <div className="p-4 border-t border-zinc-100">
                    <a
                        href="#"
                        className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-zinc-500 rounded-md hover:bg-zinc-50 hover:text-zinc-900 transition-colors group"
                    >
                        <Settings className="w-4 h-4 text-zinc-400 group-hover:text-zinc-800"></Settings>
                        Paramètres
                    </a>
                    <div className="mt-4 flex items-center gap-3 px-3">
                        <div className="w-8 h-8 rounded-full bg-zinc-200 overflow-hidden border border-zinc-300">
                            <img
                                width={24}
                                height={24}
                                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"
                                alt="Admin"
                                className="w-full h-full object-cover opacity-80"
                            />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-sm font-medium text-zinc-900">
                                Admin
                            </span>
                            <span className="text-xs text-zinc-500">
                                admin@alkebulan.com
                            </span>
                        </div>
                    </div>
                </div>
            </aside>
        </div>
    );
}
