import React from 'react';

interface SelectInputProps {
    id: string;
    label: string;
    value: string;
    onChange: (event: React.ChangeEvent<HTMLSelectElement>) => void;
    options: ReadonlyArray<{ label: string; value: string; }>;
    placeholder?: string;
}

const SelectInput: React.FC<SelectInputProps> = ({ id, label, value, onChange, options, placeholder }) => {
    return (
        <div>
            <label htmlFor={id} className="block text-gray-700 font-bold mb-2">
                {label}
            </label>
            <select
                id={id}
                value={value}
                onChange={onChange}
                className="w-full p-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-150 ease-in-out text-gray-900"
            >
                {placeholder && (
                    <option value="" disabled>
                        {placeholder}
                    </option>
                )}
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default SelectInput;
