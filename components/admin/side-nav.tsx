'use client';
import { FileText, LayoutDashboard, LogOut, Mic, Settings } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/dist/client/components/navigation';
import clsx from 'clsx';
import { useContext } from 'react';
import { SessionContext } from '@/actions/context/sessionContext';
import { supabase } from '@/lib/supabase-client';
import { useRouter } from 'next/navigation';

export default function SideNav() {
    const router = useRouter();
    const pathname = usePathname();
    const session = useContext(SessionContext);
    const logout = async () => {
        const { error } = await supabase.auth.signOut();
        if (error) {
            console.log(error);
        }
        router.push('auth/login');
    };
    const nav_items = [
        {
            title: 'Dashboard',
            link: '/admin',
            icon: (
                <LayoutDashboard className="w-4 h-4 group-hover:text-zinc-800"></LayoutDashboard>
            ),
        },
        {
            title: 'Articles',
            link: '/admin/article',
            icon: (
                <FileText className="w-4 h-4 group-hover:text-zinc-800"></FileText>
            ),
        },
    ];
    const isActive = (link: string) => {
        return link === '/admin'
            ? pathname === '/admin'
            : pathname === link || pathname.startsWith(link + '/');
    };
    return (
        <div>
            <aside className="side bg-white border-r border-zinc-200 flex flex-col justify-between  z-10">
                <div>
                    <div className="h-16 flex items-center px-6 border-b border-zinc-100">
                        <span className="text-lg font-semibold uppercase tracking-tight text-zinc-900">
                            Alkebulan.
                        </span>
                    </div>

                    <nav className="p-4 space-y-1">
                        {nav_items.map((item, i) => (
                            <Link
                                href={item.link}
                                key={i}
                                className={clsx(
                                    'flex items-center gap-2 px-3 py-2 text-sm font-semibold text-zinc-500 rounded-md hover:bg-zinc-50 hover:text-zinc-900 transition-colors group',
                                    isActive(item.link)
                                        ? 'text-zinc-900 bg-zinc-100'
                                        : ''
                                )}
                            >
                                {item.icon}
                                {item.title}
                            </Link>
                        ))}
                    </nav>
                </div>

                <div className="p-4 border-t border-zinc-100">
                    <button
                        onClick={logout}
                        className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-zinc-500 rounded-md hover:bg-zinc-50 hover:text-zinc-900 transition-colors group"
                    >
                        <LogOut className="w-4 h-4 text-zinc-400 group-hover:text-zinc-800"></LogOut>
                        Log out
                    </button>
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
                                {session?.user.email}
                            </span>
                        </div>
                    </div>
                </div>
            </aside>
        </div>
    );
}
