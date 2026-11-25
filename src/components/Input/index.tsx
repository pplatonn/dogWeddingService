import React from "react";

type InputProps = {
    isDisabled: boolean;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    variant: 'primary' | 'secondary';
    size: 'small' | 'medium';
    name: string;
    value: string;
}