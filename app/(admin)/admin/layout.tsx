import type { Metadata } from 'next';
import { Anton, Manrope } from 'next/font/google';
import '../../globals.css';
import SideNav from '@/components/admin/side-nav';

const anton = Anton({
    variable: '--font-anton',
    weight: ['400'],
    subsets: ['latin'],
});
const manrope = Manrope({
    variable: '--font-manrope',
    weight: ['300', '400', '600'],
    subsets: ['latin'],
});
export const metadata: Metadata = {
    title: 'Alkebulan technology website',
    description: 'Designed and crafted by jorvan kleiv',
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body
                className={`${manrope.variable} ${anton.variable} antialiased`}
            >
                <main className="bg-zinc-50 text-zinc-900 antialiased h-screen flex overflow-hidden selection:bg-zinc-200 selection:text-black">
                    <SideNav />
                    {children}
                </main>
            </body>
        </html>
    );
}
