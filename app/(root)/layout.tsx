import type { Metadata } from 'next';
import '../globals.css';
import Nav from '@/components/guestLayout/nav';
import Footer from '@/components/guestLayout/footer';
import CustomCursor from '@/components/guestLayout/customCusor';
import React from 'react';

export const metadata: Metadata = {
    title: 'Alkebulan technology',
    description: 'Designed and crafted by jorvan kleiv',
};

export default function Layout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`antialiased`} suppressHydrationWarning={true}>
                <Nav />
                <CustomCursor />
                {children}
                <Footer />
            </body>
        </html>
    );
}
