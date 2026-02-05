'use client';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'framer-motion';

const Nav = () => {
    const [isOpen, setIsOpen] = useState(false);
    const toggle = () => setIsOpen(!isOpen);
    const NAV_ITEMS = [
        {
            title: 'Home',
            link: '/',
        },
        {
            title: 'Blog',
            link: '/blog',
        },
        {
            title: 'Tech voice',
            link: '/podcast',
        },
        {
            title: 'Contact',
            link: '/contact',
        },
    ];
    return (
        <nav className="md:px-20 w-full px-6 flex z-30 items-center justify-between py-4 sticky top-0 self-start">
            <div className="logo text-3xl capitalize font-bold">logo</div>
            <div className="flex max-sm:hidden items-center gap-2 backdrop-blur-3xl font-display tracking-wider bg-bg-mutated rounded-sm border border-border-up">
                {NAV_ITEMS.map((item, index) => (
                    <Link
                        href={item.link}
                        key={index}
                        className="px-2.5 py-1.5 uppercase text-sm"
                    >
                        {item.title}
                    </Link>
                ))}
            </div>
            <div className="flex items-center gap-4">
                <Link
                    href="/admin"
                    className="px-2.5 text-bg text-sm bg-white rounded-sm py-1.5"
                >
                    Join us
                </Link>
                <button
                    className="text-white md:hidden sm:hidden lg:hidden"
                    onClick={toggle}
                >
                    <Menu width={16} height={16} />
                </button>
            </div>
            {isOpen && (
                <motion.div
                    initial={{ height: 0, opacity: 0, animationDelay: 1 }}
                    animate={{ opacity: 1, height: '100vh' }}
                    className="fixed top-0 flex flex-col items-center py-36 left-0 bottom-0 right-0 bg-bg"
                >
                    <button
                        className="text-white absolute right-4 top-4"
                        onClick={toggle}
                    >
                        <X width={16} height={16} />
                    </button>
                    <div className="flex flex-col text-center font-display text-6xl uppercase gap-8">
                        {NAV_ITEMS.map((item, index) => (
                            <Link href={item.link} key={index} onClick={toggle}>
                                {item.title}
                            </Link>
                        ))}
                    </div>
                </motion.div>
            )}
        </nav>
    );
};
export default Nav;
