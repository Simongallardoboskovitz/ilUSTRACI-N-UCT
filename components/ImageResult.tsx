import React from 'react';
import { AspectRatio } from '../constants';

interface ImageResultProps {
    imageUrl: string;
    onDownload: () => void;
    onDownloadSVG: () => void;
    isVectorizing: boolean;
    aspectRatio: AspectRatio;
}

const ImageResult: React.FC<ImageResultProps> = ({ imageUrl, onDownload, onDownloadSVG, isVectorizing, aspectRatio }) => {
    
    const aspectRatioClasses = {
        '1:1': 'aspect-square',
        '9:16': 'aspect-[9/16]',
        '3:4': 'aspect-[3/4]',
    };

    return (
        <div className="flex flex-col items-center animate-fade-in w-full max-w-lg lg:max-w-xl">
             <div className="mb-4 text-center p-3 bg-green-100 border border-green-400 text-green-700 rounded-lg">
                <p className="font-bold">¡Éxito!</p>
                <p>Tu ilustración se ha generado.</p>
            </div>
            <div
                className={`w-full rounded-xl shadow-lg border-2 border-gray-200 overflow-hidden ${aspectRatioClasses[aspectRatio]}`}
            >
                 <img 
                    src={imageUrl} 
                    alt="Ilustración generada" 
                    className="w-full h-full object-cover"
                    draggable={false}
                />
            </div>
            <div className="mt-6 flex space-x-4">
                <button
                    onClick={onDownload}
                    disabled={isVectorizing}
                    className="bg-emerald-600 text-white font-bold py-2 px-6 rounded-lg shadow-md hover:bg-emerald-700 transition duration-300 transform active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                    Descargar PNG
                </button>
                <button
                    onClick={onDownloadSVG}
                    disabled={isVectorizing}
                    className="bg-teal-600 text-white font-bold py-2 px-6 rounded-lg shadow-md hover:bg-teal-700 transition duration-300 transform active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                    {isVectorizing ? 'Vectorizando...' : 'Descargar SVG'}
                </button>
            </div>
        </div>
    );
};

export default ImageResult;