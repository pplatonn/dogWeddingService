import React from "react";

type FormProps = {
  size: "small" | "medium";
  children: React.ReactNode;
  onSubmit: (data: FormData) => void;
};

export const Form = React.memo(function Form({
  size,
  onSubmit,
  children,
}: FormProps) {
  return (
    <form size={size} onSubmit={onSubmit}>
      {children}
    </form>
  );
});
