import React from "react";
type ButtonProps = {
    isDisabled: boolean;
    className?: string;
    onClick?: () => void;
    variant: "primary" | "secondary";
    size: "small" | "medium";
    type: string;
    children?: React.ReactNode;
};
export declare function Button({ isDisabled, onClick, variant, type, className, size, children, }: ButtonProps): any;
export {};
//# sourceMappingURL=index.d.ts.map