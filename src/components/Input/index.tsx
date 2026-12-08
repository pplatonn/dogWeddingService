import React, { forwardRef } from "react";

type InputProps = {
  isDisabled?: boolean;
  id: string;
  name: string;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  className?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type: "text" | "date";
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ isDisabled, onChange, onBlur, className, type, id, name }, ref) => {
    return (
      <input
        disabled={isDisabled}
        onChange={onChange}
        ref={ref}
        onBlur={onBlur}
        name={name}
        className={className}
        id={id}
        type={type}
      />
    );
  },
);
