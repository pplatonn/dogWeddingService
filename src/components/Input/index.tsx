import React from "react";

type InputProps = {
  isDisabled?: boolean;
  id: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  variant: "primary" | "secondary";
  size: "small" | "medium";
  name: string;
  value: string;
  type: string;
};

export function Input(
  isDisabled,
  onChange,
  variant,
  size,
  id,
  name,
  type,
  value: InputProps,
) {
  return (
    <input
      isDisabled={isDisabled}
      onChange={onChange}
      variant={variant}
      size={size}
      value={value}
      name={name}
      id={id}
      type={type}
    />
  );
}
