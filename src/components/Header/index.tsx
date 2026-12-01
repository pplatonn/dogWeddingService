import React from "react";

type HeaderProps = {
    children: React.ReactNode;
}


export function Header(children: HeaderProps) {
    return(
        <header>{children}</header>
    )
}