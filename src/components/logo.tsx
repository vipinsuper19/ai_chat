import type { FC } from 'react';
import { Bot } from 'lucide-react';
import { cn } from '@/lib/utils';

interface LogoProps {
    className?: string;
}

export const Logo: FC<LogoProps> = ({ className }) => {
    return (
        <div className={cn("flex items-center gap-2", className)}>
            <Bot className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold tracking-tight text-foreground font-headline">
                Eva AI
            </span>
        </div>
    );
};