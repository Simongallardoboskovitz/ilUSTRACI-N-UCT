import React from 'react';
import SelectInput from './SelectInput';
import Button from './Button';
import { AspectRatio } from '../constants';

interface SidebarProps {
    career: string;
    setCareer: (value: string) => void;
    landscape: string;
    setLandscape: (value: string) => void;
    aspectRatio: AspectRatio;
    setAspectRatio: (value: AspectRatio) => void;
    onGenerate: () => void;
    isLoading: boolean;
    careerOptions: string[];
    landscapeOptions: string[];
    aspectRatioOptions: ReadonlyArray<{ label: string; value: AspectRatio; }>;
}

const Sidebar: React.FC<SidebarProps> = ({
    career,
    setCareer,
    landscape,
    setLandscape,
    aspectRatio,
    setAspectRatio,
    onGenerate,
    isLoading,
    careerOptions,
    landscapeOptions,
    aspectRatioOptions,
}) => {
    return (
        <aside className="w-full md:w-1/3 lg:w-1/4 bg-white p-8 shadow-2xl md:min-h-screen">
            <div className="sticky top-8">
                <h1 className="text-3xl font-bold text-center text-gray-800 mb-4">Generador de Ilustraciones</h1>
                <p className="text-center text-gray-600 mb-8">
                    Selecciona una carrera y un paisaje para generar una ilustración abstracta.
                </p>
                
                <div className="space-y-6">
                    <SelectInput
                        id="career-select"
                        label="Selecciona una Carrera:"
                        value={career}
                        onChange={(e) => setCareer(e.target.value)}
                        options={careerOptions.map(opt => ({ label: opt, value: opt }))}
                        placeholder="Elige una carrera..."
                    />
                    
                    <SelectInput
                        id="landscape-select"
                        label="Selecciona un Paisaje:"
                        value={landscape}
                        onChange={(e) => setLandscape(e.target.value)}
                        options={landscapeOptions.map(opt => ({ label: opt, value: opt }))}
                        placeholder="Elige un paisaje..."
                    />

                    <SelectInput
                        id="aspect-ratio-select"
                        label="Selecciona Proporción:"
                        value={aspectRatio}
                        onChange={(e) => setAspectRatio(e.target.value as AspectRatio)}
                        options={aspectRatioOptions}
                    />
                </div>
                
                <div className="mt-8">
                    <Button onClick={onGenerate} disabled={isLoading || !career || !landscape}>
                        {isLoading ? 'Generando...' : 'Generar Ilustración'}
                    </Button>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;