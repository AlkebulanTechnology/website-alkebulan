import { JSX } from 'react';
import clsx from 'clsx';

interface CardTriggerProps {
    item: {
        heading: string;
        description: string;
        icon: JSX.Element;
        active: boolean;
    };
}
export default function CardTrigger({ item }: CardTriggerProps) {
    return (
        <button
            className={clsx(
                'px-4 cursor-pointer hover:bg-foreground/2 flex items-center gap-x-3 py-4 w-full rounded-lg transition-all duration-300',
                { 'bg-background-mutated border border-border': item.active }
            )}
        >
            <span className="p-2 rounded-lg border bg-[#171717] border-border">
                {item.icon}
            </span>
            <span className="flex items-start flex-col">
                <span className="text-sm text-foreground">{item.heading}</span>
                <span className="text-xs font-extralight text-foreground-mutated">
                    {item.description}
                </span>
            </span>
        </button>
    );
}
