import React, { useState, useCallback } from 'react';
import { generateIllustration, vectorizeImage } from './services/geminiService';
import { CAREER_OPTIONS, LANDSCAPE_OPTIONS, ARAUCANIA_FLORA_FAUNA, BASE_STYLE_PROMPT, ASPECT_RATIO_OPTIONS, AspectRatio } from './constants';
import Sidebar from './components/Sidebar';
import MainContent from './components/MainContent';

const App: React.FC = () => {
    const [career, setCareer] = useState<string>('');
    const [landscape, setLandscape] = useState<string>('');
    const [aspectRatio, setAspectRatio] = useState<AspectRatio>('1:1');
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [isVectorizing, setIsVectorizing] = useState<boolean>(false);
    const [imageUrl, setImageUrl] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleGenerate = useCallback(async () => {
        if (!career || !landscape) {
            setError("Por favor, selecciona una carrera Y un paisaje.");
            return;
        }

        setIsLoading(true);
        setImageUrl(null);
        setError(null);

        try {
            const combinedPrompt = `El paisaje de ${landscape} es el elemento principal y contenedor, un escenario natural con perspectiva y aire, evitando la saturación. Dentro de este entorno, integra de forma armónica a un profesional de ${career}, quien no debe parecer flotante ni aislado. ${ARAUCANIA_FLORA_FAUNA} La flora y fauna seleccionadas deben ubicarse con coherencia ecológica. El resultado final debe ser una composición equilibrada, que transmita integración, con menos elementos fragmentados y un claro protagonismo del paisaje.`;
            const finalPrompt = `${BASE_STYLE_PROMPT} Basado en el siguiente tema: "${combinedPrompt}"`;

            const base64Data = await generateIllustration(finalPrompt, aspectRatio);
            if (base64Data) {
                const url = `data:image/png;base64,${base64Data}`;
                setImageUrl(url);
            } else {
                throw new Error("La API no devolvió datos de imagen.");
            }
        } catch (err) {
            console.error('Error generating image:', err);
            const errorMessage = err instanceof Error ? err.message : "Ocurrió un error desconocido.";
            setError(`Error al generar la imagen: ${errorMessage}`);
        } finally {
            setIsLoading(false);
        }
    }, [career, landscape, aspectRatio]);

    const getUpscaledImageAsUrl = useCallback((): Promise<string> => {
        return new Promise((resolve, reject) => {
            if (!imageUrl) {
                return reject(new Error("No image URL available."));
            }

            const image = new Image();
            image.crossOrigin = 'anonymous';
            image.onload = () => {
                const canvas = document.createElement('canvas');
                const ctx = canvas.getContext('2d');
                if (!ctx) {
                    return reject(new Error("Could not get canvas context."));
                }
                
                const outputScale = 3;
                
                canvas.width = image.naturalWidth * outputScale;
                canvas.height = image.naturalHeight * outputScale;

                ctx.drawImage(
                    image,
                    0, 0,
                    canvas.width, canvas.height
                );

                resolve(canvas.toDataURL('image/png'));
            };
            image.onerror = () => reject(new Error("Failed to load image."));
            image.src = imageUrl;
        });
    }, [imageUrl]);

    const handleDownload = useCallback(async () => {
        if (!imageUrl) return;
        try {
            const url = await getUpscaledImageAsUrl();
            const link = document.createElement('a');
            link.href = url;
            link.download = 'ilustracion.png';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } catch (error) {
            console.error("Failed to download PNG:", error);
            setError("Error al preparar la descarga de la imagen.");
        }
    }, [getUpscaledImageAsUrl, imageUrl]);

    const handleDownloadSVG = useCallback(async () => {
        if (!imageUrl) return;
        
        setIsVectorizing(true);
        setError(null);

        try {
            const base64Data = imageUrl.split(',')[1];
            if (!base64Data) {
                throw new Error("No se pudo extraer la información de la imagen.");
            }

            const svgContent = await vectorizeImage(base64Data, 'image/png');

            const blob = new Blob([svgContent], { type: 'image/svg+xml' });
            const url = URL.createObjectURL(blob);
            
            const link = document.createElement('a');
            link.href = url;
            link.download = 'ilustracion.svg';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);

        } catch (error) {
            console.error("Failed to download SVG:", error);
            const errorMessage = error instanceof Error ? error.message : "Ocurrió un error desconocido.";
            setError(`Error al vectorizar la imagen: ${errorMessage}`);
        } finally {
            setIsVectorizing(false);
        }
    }, [imageUrl]);


    return (
        <div className="flex flex-col md:flex-row min-h-screen font-sans">
            <Sidebar
                career={career}
                setCareer={setCareer}
                landscape={landscape}
                setLandscape={setLandscape}
                aspectRatio={aspectRatio}
                setAspectRatio={setAspectRatio}
                onGenerate={handleGenerate}
                isLoading={isLoading}
                careerOptions={CAREER_OPTIONS}
                landscapeOptions={LANDSCAPE_OPTIONS}
                aspectRatioOptions={ASPECT_RATIO_OPTIONS}
            />
            <MainContent
                isLoading={isLoading || isVectorizing}
                loadingText={isVectorizing ? 'Vectorizando tu ilustración...' : undefined}
                imageUrl={imageUrl}
                error={error}
                onDownload={handleDownload}
                onDownloadSVG={handleDownloadSVG}
                isVectorizing={isVectorizing}
                aspectRatio={aspectRatio}
            />
        </div>
    );
};

export default App;