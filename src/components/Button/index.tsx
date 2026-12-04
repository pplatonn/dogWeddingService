import React from "react";

type ButtonProps = {
  isDisabled: boolean;
  onClick: () => void;
  variant: "primary" | "secondary";
  size: "small" | "medium";
  type: string;
  children?: React.ReactNode;
};

export function Button(
  isDisabled,
  onClick,
  variant,
  type,
  size,
  children: ButtonProps,
) {
  return (
    <Button
      isDisabled={isDisabled}
      onClick={onClick}
      variant={variant}
      size={size}
      type={type}
    >
      {children}
    </Button>
  );
}
