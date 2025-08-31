import React from 'react';

interface LoaderProps {
    text?: string;
}

const Loader: React.FC<LoaderProps> = ({ text }) => {
    return (
        <div className="flex flex-col items-center justify-center text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500 mb-4"></div>
            <span className="text-gray-600 font-medium text-lg">{text || 'Generando tu ilustración...'}</span>
            <p className="text-gray-500 mt-2">Esto puede tardar un momento.</p>
        </div>
    );
};

export default Loader;