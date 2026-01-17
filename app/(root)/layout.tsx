import type { Metadata } from 'next';
import { Anton, Manrope } from 'next/font/google';
import '../globals.css';
import Nav from '@/components/guestLayout/nav';
import Footer from '@/components/guestLayout/footer';
import CustomCursor from '@/components/guestLayout/customCusor';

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

export default function Layout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body
                className={`${manrope.variable} ${anton.variable} antialiased`}
            >
                <Nav />
                <CustomCursor />
                {children}
                <Footer />
            </body>
        </html>
    );
}
