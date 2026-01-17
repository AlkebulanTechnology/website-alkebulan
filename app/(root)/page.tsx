import Hero from '@/components/hero';
import Services from '@/components/mission';
import WorkMarquee from '@/components/marquee';
import Testimonials from '@/components/Testimonial';
import FAQ from '@/components/faq';
import Link from 'next/link';

export default function Home() {
    return (
        <div>
            <Hero />
            <Services />
            <WorkMarquee />
            <div className="py-20 flex justify-center bg-[#050505]">
                <Link
                    href="/blog"
                    className="px-8 py-4 border border-white/20 rounded-full uppercase tracking-widest text-sm hover:bg-white hover:text-black transition-colors cursor-hover"
                >
                    Read our Journal
                </Link>
            </div>
            <Testimonials />
            <FAQ />
        </div>
    );
}
