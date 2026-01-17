'use client';

import gsap from 'gsap';
import { useEffect } from 'react';

export function Spinner() {
    useEffect(() => {
        const tl = gsap.timeline();
        tl.from('.e1', {
            opacity: 0,
            rotateZ: 60,
            duration: 1,
        });
        tl.from('.e2', {
            opacity: 0,
            rotateZ: -60,
            duration: 1,
        });
        tl.from('.e3', {
            opacity: 0,
            width: 0,
            height: 0,
            duration: 1,
            ease: 'power4.out',
        });
    }, []);
    return (
        <div>
            <div className="e1 lg:w-[480px] md:w-[480px]  max-sm:w-[370px] flex relative aspect-square rounded-full justify-center items-center gradient-border">
                <div className="absolute top-1/2 -left-2 rounded-full w-4 aspect-square bg-accent/60"></div>
                <div className="e2 lg:w-[390px] md:w-[390px]  max-sm:w-[290px] relative flex aspect-square rounded-full justify-center items-center gradient-border">
                    <div className="absolute top-20 right-4 rounded-full w-6 aspect-square bg-accent/60"></div>
                    <div className="absolute top-7/8 right-1/6 rounded-full w-5 aspect-square bg-accent/60"></div>
                    <div className="lg:w-[300px] md:w-[300px] shadow-2xl shadow-accent/80 max-sm:w-[200px] flex gradient-except aspect-square rounded-full justify-center items-center">
                        <div className="e3 lg:w-[200px] md:w-[200px]  max-sm:w-[100px] sm:w-[100px] bg-background flex aspect-square rounded-full justify-center items-center"></div>
                    </div>
                </div>
            </div>
        </div>
    );
}
