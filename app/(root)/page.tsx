import Hero from '@/components/hero';
import Services from '@/components/mission';
import WorkMarquee from '@/components/marquee';
import Testimonials from '@/components/Testimonial';
import FAQ from '@/components/faq';

export default function Home() {
    return (
        <div>
            <Hero />
            <Services />
            <WorkMarquee />
            <Testimonials />
            <FAQ />
        </div>
    );
}
