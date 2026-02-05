import type { Metadata } from 'next';
import '../../globals.css';
import SideNav from '@/components/admin/side-nav';
import { SessionWrapper } from '@/actions/context/sessionContext';
import DashboardHeader from '@/components/admin/DashboardHeader';

export const metadata: Metadata = {
    title: 'Administrator',
    description: 'Designed and crafted by jorvan kleiv',
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body suppressHydrationWarning={true}>
                <SessionWrapper>
                    <main className="layout-grid text-zinc-900 selection:bg-zinc-200 selection:text-black">
                        <SideNav />
                        <DashboardHeader />
                        <div className="content bg-zinc-50">{children}</div>
                    </main>
                </SessionWrapper>
            </body>
        </html>
    );
}
