'use client';

import { MoveUpRight, Play } from 'lucide-react';
import Link from 'next/link';

const Hero: React.FC = () => {
    return (
        <>
            <div className="absolute w-full z-10 top-0 h-full">
                <iframe
                    src="https://my.spline.design/claritystream-a72K0KUwFoZV82QBzvu52Kai/"
                    frameBorder={0}
                    width="100%"
                    height="100%"
                ></iframe>
            </div>
            <section className="h-screen relative z-20  py-20 md:py-20 px-6 md:px-20 w-full bg-transparent">
                <div className="flex relative flex-col gap-5 justify-center items-start">
                    <h1 className="md:text-[84px] max-sm:text-5xl lg:text-[84px] max-sm:leading-tight md:w-6/8 lg:w-6/8 max-sm:w-full font-display tracking-tight lg:leading-21 md:leading-21 uppercase">
                        build to <span className="text-accent">inspire</span>,
                        design, craft and elevate.
                    </h1>
                    <p className="text-base selection:bg-accent selection:text-bg lg:w-3/8 md:w-3/8 leading-6 text-slate-200/80">
                        We combine deep expertise in software development with
                        cutting-edge innovation in artificial intelligence to
                        create custom applications that not only solve your most
                        complex challenges but also unlock new opportunities for
                        growth and efficiency.
                    </p>
                    <div className="flex max-sm:mt-4 items-center gap-5">
                        <Link
                            href="/blog"
                            className="flex py-1.5 mt-2 pl-2.5 px-1.5 items-center gap-2 bg-white rounded-md"
                        >
                            <span className="text-base text-bg leading-none">
                                Explore news
                            </span>
                            <span className="text-base leading-tight px-1 py-1 bg-accent rounded-sm">
                                <MoveUpRight
                                    height={16}
                                    width={16}
                                    className="text-white"
                                />
                            </span>
                        </Link>
                        <Link
                            href="/podcast"
                            className="flex py-1.5 mt-2 pl-2.5 px-1.5 items-center gap-2 rounded-md"
                        >
                            <span className="text-base leading-tight px-1.5 py-1.5 bg-white rounded-full">
                                <Play
                                    height={20}
                                    width={20}
                                    className="text-bg"
                                />
                            </span>
                            <span className="text-base text-white leading-none">
                                New Episodes
                            </span>
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Hero;
