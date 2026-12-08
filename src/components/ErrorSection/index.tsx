import React from "react";

type ErrorSectionProps = {
  children?: React.ReactNode;
};

export function ErrorSection({ children }: ErrorSectionProps) {
  if (!children) return null;
  return <p>{children}</p>;
}
