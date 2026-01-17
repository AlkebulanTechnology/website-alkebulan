export const Visual = ({ type, color }: { type: string; color: string }) => {
    if (type === 'grid') {
        return (
            <div className="mt-8 w-full h-40 border border-white/5 rounded-lg bg-black/40 relative overflow-hidden flex items-center justify-center group">
                <div className="absolute inset-0 grid grid-cols-6 grid-rows-3 gap-px opacity-10 group-hover:opacity-20 transition-opacity duration-500">
                    {[...Array(18)].map((_, i) => (
                        <div
                            key={i}
                            className={
                                i % 3 === 0
                                    ? 'bg-white/10'
                                    : i % 2 === 0
                                      ? 'bg-white/5'
                                      : 'bg-transparent'
                            }
                        />
                    ))}
                </div>
                <span className="text-[10px] font-mono text-zinc-500 bg-black/80 px-3 py-1 rounded border border-white/5 backdrop-blur">
                    INTERFACE_RENDER_v2.0
                </span>
            </div>
        );
    }

    if (type === 'blockchain') {
        return (
            <div className="mt-8 w-full h-40 border border-white/5 rounded-lg bg-black/40 flex items-center justify-center relative overflow-hidden">
                <div className="absolute w-full border-t border-white/5 top-1/2"></div>
                <div className="flex gap-8 z-10">
                    {[...Array(3)].map((_, i) => (
                        <div
                            key={i}
                            className="w-8 h-8 bg-zinc-900 rounded border border-zinc-800 flex items-center justify-center shadow-lg"
                        >
                            <div className="w-1.5 h-1.5 bg-purple-500 rounded-full shadow-[0_0_10px_rgba(168,85,247,0.5)]"></div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    if (type === 'mobile') {
        return (
            <div className="mt-8 w-full h-40 border border-white/5 rounded-lg bg-black/40 flex items-center justify-center relative overflow-hidden">
                <div className="w-32 h-full border-x border-white/5 bg-black/20 relative">
                    <div className="absolute top-4 left-4 right-4 h-1.5 bg-zinc-800 rounded-full w-12 mx-auto"></div>
                    <div className="absolute top-10 left-4 right-4 bottom-4 border border-white/5 rounded bg-white/[0.02]"></div>
                </div>
            </div>
        );
    }

    if (type === 'saas') {
        return (
            <div className="mt-8 w-full h-40 border border-white/5 rounded-lg bg-black/40 flex flex-col gap-3 p-6 justify-center">
                <div className="flex gap-2">
                    <div className="w-6 h-6 rounded bg-zinc-800"></div>
                    <div className="flex-1 h-6 rounded bg-zinc-900 border border-white/5"></div>
                </div>
                <div className="flex gap-2">
                    <div className="w-1/3 h-16 rounded bg-zinc-900 border border-white/5 relative overflow-hidden">
                        <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-teal-500/10"></div>
                    </div>
                    <div className="w-2/3 h-16 rounded bg-zinc-900 border border-white/5"></div>
                </div>
            </div>
        );
    }

    return null;
};
