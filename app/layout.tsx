import { Anton, Manrope } from 'next/font/google';
import './globals.css';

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
                {children}
            </body>
        </html>
    );
}
