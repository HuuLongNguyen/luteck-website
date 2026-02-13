import React from 'react';

interface LogoProps {
    className?: string;
}

export function Logo({ className }: LogoProps) {
    return (
        <svg
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
        >
            {/* Top-left vertical piece */}
            <path
                d="M30 10 L55 10 L55 45 L30 45 Z"
                fill="#10B981"
            />
            {/* Top-right accent piece (folded look) */}
            <path
                d="M55 10 L80 10 L55 45 Z"
                fill="#059669"
            />
            {/* Middle diagonal piece (dark slate) */}
            <path
                d="M30 45 L55 45 L80 70 L55 70 Z"
                fill="#334155"
            />
            {/* Bottom horizontal piece */}
            <path
                d="M30 70 L90 70 L90 90 L30 90 Z"
                fill="#10B981"
            />
            {/* Small accent on the corner */}
            <path
                d="M30 45 L55 70 L30 70 Z"
                fill="#059669"
            />
        </svg>
    );
}
