import React from "react";

type FormProps = {
    size: 'small' | 'medium';
    children: React.ReactNode;
    onSubmit: (data: FormData) => void;
}

export function Form(size, onSubmit, children: FormProps) {
    return(
        <form
        size={size}
        onSubmit={onSubmit}
        >
            {children}
        </form>
    )
}