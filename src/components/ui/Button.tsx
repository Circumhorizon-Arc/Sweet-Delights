import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

import Link from 'next/link';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    href?: string;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'primary', size = 'md', href, ...props }, ref) => {
        const classes = cn(
            'inline-flex items-center justify-center rounded-full font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-pink focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none',
            {
                'bg-bakery-pink text-bakery-brown hover:bg-bakery-pink-hover':
                    variant === 'primary',
                'bg-bakery-beige text-bakery-brown hover:bg-opacity-80':
                    variant === 'secondary',
                'border-2 border-bakery-brown text-bakery-brown hover:bg-bakery-brown hover:text-bakery-cream':
                    variant === 'outline',
                'hover:bg-bakery-beige hover:text-bakery-brown': variant === 'ghost',
                'h-9 px-4 text-sm': size === 'sm',
                'h-11 px-6 text-base': size === 'md',
                'h-14 px-8 text-lg': size === 'lg',
            },
            className
        );

        if (href) {
            return (
                <Link href={href} className={classes}>
                    {props.children}
                </Link>
            );
        }

        return (
            <button
                ref={ref}
                className={classes}
                {...props}
            />
        );
    }
);

Button.displayName = 'Button';
