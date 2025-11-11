
import React from 'react';

const Spinner: React.FC<{className?: string}> = ({className}) => (
    <div className={`animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white ${className}`}></div>
);

export const FullScreenLoader: React.FC = () => (
    <div className="fixed inset-0 bg-white bg-opacity-75 flex justify-center items-center z-50">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600"></div>
    </div>
);


export default Spinner;
