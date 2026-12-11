import type { ReactNode } from "react";
import "./pageLayout.css";
import { SkipLink } from "../skipLink/skipLink";

interface PageLayoutProps
{
    header: ReactNode;
    children: ReactNode;
    footer?: ReactNode;
}

export function PageLayout({ header, children, footer }: PageLayoutProps) {
    return (
        <div className="page-layout">
            <SkipLink/>
            <header>{header}</header>
            <main id="main-content" tabIndex={-1}>{children}</main>
            {footer && <footer>{footer}</footer>}
        </div>
    );
}