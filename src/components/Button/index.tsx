import React from "react";

type ButtonProps = {
    isDisabled: boolean;
    onClick: () => void;
    variant: 'primary' | 'secondary';
    size: 'small' | 'medium';
    children?: React.ReactNode;
}