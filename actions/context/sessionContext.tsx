'use client';

import { createContext, useState, useEffect } from 'react';
import { Session } from '@supabase/supabase-js';
import { supabase } from '@/lib/supabase-client';

export const SessionContext = createContext<Session | null>(null);

export const SessionWrapper = ({ children }: { children: React.ReactNode }) => {
    const [session, setSession] = useState<Session | null>(null);
    useEffect(() => {
        const getSessionData = async () => {
            const { data } = await supabase.auth.getSession();
            setSession(data.session);
        };
        getSessionData();
    }, []);
    // console.log(session?.user.id);
    return (
        <SessionContext.Provider value={session}>
            {children}
        </SessionContext.Provider>
    );
};
