'use server';

import { supabase } from '@/lib/supabase-client';

export async function LoginAction(prevState: any, formData: FormData) {
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;

    if (!email || !password || !password.length) {
        return {
            success: false,
            message: 'Each field of at least 3 chars is required',
        };
    }
    await supabase.auth.signInWithPassword({
        email: email,
        password: password,
    });
    return {
        success: true,
        message: 'Login successfull',
    };
}
export async function RegisterAction(prevState: any, formData: FormData) {
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    if (!email || !password || !password.length) {
        return {
            success: false,
            message: 'Each field of at least 3 chars is required',
        };
    }
    await supabase.auth.signUp({
        email: email,
        password: password,
        options: {
            emailRedirectTo: 'http://localhost:3000/admin',
        },
    });
    return {
        success: true,
        message: 'Registered successfully',
    };
}
export async function sendEmailAction(prevState: any, formData: FormData) {
    const from = formData.get('from') as string;
    const to = 'alkebulantechnology@gmail.com';
    const subject = formData.get('subject') as string;
    const body = formData.get('body') as string;
}
