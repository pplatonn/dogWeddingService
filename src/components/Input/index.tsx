import React from "react";

type InputProps = {
    isDisabled?: boolean;
    id: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    variant: 'primary' | 'secondary';
    size: 'small' | 'medium';
    name: string;
    value: string;
}

export function Input(isDisabled, onChange, variant, size, name, value: InputProps) {
    return(
        <input isDisabled={isDisabled} onChange={onChange} variant={variant} size={size} />
    )
}