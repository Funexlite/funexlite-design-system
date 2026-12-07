import React, { forwardRef } from 'react';
import './Button.css';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'danger';
    size?: 'sm' | 'md' | 'lg';
    isLoading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ variant = 'primary', size = 'md', isLoading = false, children, disabled, className = '', ...props }, ref) => {
        return (
            <button
                ref={ref}
                disabled={disabled || isLoading}
                aria-busy={isLoading}
                className={`ds-button ds-button--${variant} ds-button--${size} ${className}`}
                {...props}
            >
                {isLoading ? <span className="ds-button__spinner" aria-hidden="true" /> : null}
                <span className={isLoading ? 'ds-button__content--hidden' : ''}>{children}</span>
            </button>
        );
    }
);

Button.displayName = 'Button';