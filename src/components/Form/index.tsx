import React from "react";

type FormProps = {
    size: 'small' | 'medium';
    children: React.ReactNode;
    onSubmit: (data: FormData) => void;
}