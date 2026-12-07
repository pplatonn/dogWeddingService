import React from "react";

type ErrorSectionProps = {
  children?: React.ReactNode;
};

export function ErrorSection({ children }: ErrorSectionProps) {
  return <p>{children}</p>;
}
