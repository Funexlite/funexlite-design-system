import React, { forwardRef, useId } from 'react';
import './Input.css';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
    error?: string;
    helperText?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
    ({ label, error, helperText, id, className = '', ...props }, ref) => {
        const generatedId = useId();
        const inputId = id ?? generatedId;
        const messageId = `${inputId}-message`;
        const describedBy = error || helperText ? messageId : undefined;

        return (
            <div className={`ds-field ${className}`}>
                <label htmlFor={inputId} className="ds-field__label">
                    {label}
                </label>
                <input
                    ref={ref}
                    id={inputId}
                    aria-invalid={Boolean(error)}
                    aria-describedby={describedBy}
                    className={`ds-field__input ${error ? 'ds-field__input--error' : ''}`}
                    {...props}
                />
                {error ? (
                    <p id={messageId} className="ds-field__message ds-field__message--error" role="alert">
                        {error}
                    </p>
                ) : helperText ? (
                    <p id={messageId} className="ds-field__message">
                        {helperText}
                    </p>
                ) : null}
            </div>
        );
    }
);

Input.displayName = 'Input';