import React, { ReactNode } from "react";

type MenuProps = {
  children: ReactNode;
};

export function Menu({ children }: MenuProps) {
  return <menu>{children}</menu>;
}
