import React from "react";
import { clsx } from "clsx";

import css from "./style.module.css";

type ButtonProps = {
  isDisabled: boolean;
  className?: string;
  onClick?: () => void;
  variant: "primary" | "secondary";
  size: "small" | "medium";
  type: string;
  children?: React.ReactNode;
};

export function Button({
  isDisabled,
  onClick,
  variant,
  type,
  className,
  size,
  children,
}: ButtonProps) {
  return (
    <Button
      isDisabled={isDisabled}
      onClick={onClick}
      className={clsx(
        css.button,
        css[`button--${variant}`],
        css[`button--${size}`],
        className,
      )}
      variant={variant}
      size={size}
      type={type}
    >
      {children}
    </Button>
  );
}
