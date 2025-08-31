import React from 'react';

interface ZoomSliderProps {
    label: string;
    value: number;
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
    min?: number;
    max?: number;
    step?: number;
    disabled?: boolean;
}

const ZoomSlider: React.FC<ZoomSliderProps> = ({ label, value, onChange, min = 1, max = 2, step = 0.01, disabled = false }) => {
    const percentage = ((value - min) / (max - min)) * 100;
    
    return (
        <div>
            <label className="block text-gray-700 font-bold mb-2">
                {label} <span className="text-gray-500 font-normal">({value.toFixed(2)}x)</span>
            </label>
            <input
                type="range"
                value={value}
                onChange={onChange}
                min={min}
                max={max}
                step={step}
                disabled={disabled}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer disabled:cursor-not-allowed"
                style={{
                    background: disabled 
                        ? '#e5e7eb' 
                        : `linear-gradient(to right, #3b82f6 ${percentage}%, #d1d5db ${percentage}%)`
                }}
            />
        </div>
    );
};

export default ZoomSlider;