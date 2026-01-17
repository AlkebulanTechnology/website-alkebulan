export default function Heading({
    children,
    caption,
}: Readonly<{ children: React.ReactNode; caption?: string }>) {
    return (
        <div className="w-full z-10 text-scrolled text-center">
            <div className="flex flex-col gap-0.5">
                <small className="text-xs text-accent uppercase font-light">
                    {caption}
                </small>
                <h2 className="text-6xl font-medium">
                    <span>{children}</span>
                </h2>
            </div>
        </div>
    );
}
