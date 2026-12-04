import type { ReactNode } from "react";
import "./pageLayout.css";

interface PageLayoutProps
{
    header: ReactNode;
    children: ReactNode;
    footer?: ReactNode;
}

export function PageLayout({ header, children, footer }: PageLayoutProps) {
    return (
        <div className="page-layout">
            <header>{header}</header>
            <main id="main-content">{children}</main>
            {footer && <footer>{footer}</footer>}
        </div>
    );
}