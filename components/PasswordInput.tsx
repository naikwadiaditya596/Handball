import React, { useState } from 'react';

interface PasswordInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    containerClassName?: string;
}

const EyeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    </svg>
);

const EyeOffIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.542-7 .525-1.666 1.39-3.176 2.458-4.5l-2.04-2.04A12.02 12.02 0 001.5 12c1.274 4.057 5.064 7 9.542 7 .847 0 1.67-.102 2.464-.29M15.536 15.536A4.986 4.986 0 0112 17a5 5 0 01-5-5c0-.62.11-1.213.313-1.768m2.158-2.158A4.986 4.986 0 0112 7a5 5 0 015 5c0 .62-.11 1.213-.313 1.768m-2.158 2.158l-8.485-8.485M17.55 17.55l-2.04-2.04" />
    </svg>
);


const PasswordInput: React.FC<PasswordInputProps> = ({ containerClassName, ...props }) => {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className={`relative ${containerClassName}`}>
            <input
                {...props}
                type={showPassword ? 'text' : 'password'}
                className="appearance-none block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
            />
            <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-sm leading-5"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
                {showPassword ? <EyeOffIcon /> : <EyeIcon />}
            </button>
        </div>
    );
};

export default PasswordInput;
