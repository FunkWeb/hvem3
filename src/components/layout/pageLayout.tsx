import type { ReactNode } from "react";

interface PageLayoutProps
{
    header: ReactNode;
    children: ReactNode;
    footer?: ReactNode;
}
