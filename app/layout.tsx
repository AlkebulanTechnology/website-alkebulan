import { Anton, Manrope } from 'next/font/google';
import './globals.css';
import localFont from 'next/font/local';

const anton = Anton({
    variable: '--font-anton',
    weight: ['400'],
    subsets: ['latin'],
});

const helvetica_neue = localFont({
    src: '../assets/helvetica-neue/HelveticaNeue-Roman.otf',
    variable: '--helvetica-neue',
    style: 'normal',
    weight: '400',
});

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body
                suppressHydrationWarning={true}
                className={`${anton.variable} ${helvetica_neue.variable} antialiased`}
            >
                {children}
            </body>
        </html>
    );
}
