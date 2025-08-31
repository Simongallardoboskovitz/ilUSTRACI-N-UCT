import React from 'react';
import Loader from './Loader';
import ImageResult from './ImageResult';
import { AspectRatio } from '../constants';

interface MainContentProps {
    isLoading: boolean;
    loadingText?: string;
    imageUrl: string | null;
    error: string | null;
    onDownload: () => void;
    onDownloadSVG: () => void;
    isVectorizing: boolean;
    aspectRatio: AspectRatio;
}

const MainContent: React.FC<MainContentProps> = ({ 
    isLoading,
    loadingText,
    imageUrl, 
    error, 
    onDownload, 
    onDownloadSVG, 
    isVectorizing,
    aspectRatio
}) => {
    return (
        <main className="w-full md:w-2/3 lg:w-3/4 flex-grow p-8 flex flex-col items-center justify-center bg-gray-100">
            {isLoading && <Loader text={loadingText} />}
            
            {error && !isLoading && (
                 <div className="text-center p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
                    <p className="font-bold">Error</p>
                    <p>{error}</p>
                </div>
            )}
            
            {imageUrl && !isLoading && (
                <ImageResult 
                    imageUrl={imageUrl} 
                    onDownload={onDownload} 
                    onDownloadSVG={onDownloadSVG}
                    isVectorizing={isVectorizing}
                    aspectRatio={aspectRatio}
                />
            )}

            {!isLoading && !imageUrl && !error && (
                <div className="text-center text-gray-500">
                    <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <h3 className="mt-2 text-sm font-medium">No hay ilustración</h3>
                    <p className="mt-1 text-sm">Tu ilustración generada aparecerá aquí.</p>
                </div>
            )}
        </main>
    );
};

export default MainContent;