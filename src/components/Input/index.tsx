import React, { forwardRef } from "react";
import { ref } from "yup";

type InputProps = {
  isDisabled?: boolean;
  id: string;
  className?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  size: "small" | "medium";
  name: string;
  type: string;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ isDisabled, onChange, size, className, name, type, id }): InputProps => {
    return (
      <input
        isDisabled={isDisabled}
        onChange={onChange}
        ref={ref}
        className={className}
        size={size}
        name={name}
        id={id}
        type={type}
      />
    );
  },
);
