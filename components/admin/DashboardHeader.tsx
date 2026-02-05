'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Session, User } from '@supabase/supabase-js';
import { supabase } from '@/lib/supabase-client';

const DashboardHeader = () => {
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        async function getUser() {
            const {
                data: { user },
            } = await supabase.auth.getUser();
            console.log(user?.email);
            setUser(user);
        }

        getUser();
    }, []);

    return (
        <>
            <header className="bg-white border-b border-zinc-200 flex header items-center justify-between px-8 shrink-0 z-20">
                <div className="flex items-center gap-4">
                    <nav className="flex text-sm text-zinc-500">
                        <Link
                            href="/"
                            className="hover:text-zinc-900 transition-colors"
                        >
                            Alkebulan
                        </Link>
                        <span className="mx-2 text-zinc-300">/</span>
                        <span className="font-medium text-zinc-900">
                            Dashboard
                        </span>
                    </nav>
                </div>
                <div className="w-8 outline outline-accent outline-offset-1 aspect-square flex justify-center items-center bg-accent rounded-full">
                    {user?.email && (
                        <span className="font-bold uppercase text-zinc-900">
                            {user.email?.substring(0, 2)}
                        </span>
                    )}
                </div>
            </header>
        </>
    );
};
export default DashboardHeader;
