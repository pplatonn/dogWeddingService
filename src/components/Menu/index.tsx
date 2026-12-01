import React, {ReactNode} from "react";

type MenuProps = {
    size: 'small' | 'medium';
    children: ReactNode;
}

export function Menu(size,children: MenuProps) {
    return(
        <menu size={size}>{children}</menu>
    )
}