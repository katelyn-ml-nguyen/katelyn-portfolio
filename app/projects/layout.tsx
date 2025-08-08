import React from "react";

import BreadcrumbNav from '@/components/BreadcrumbNav';

    
export default function ProjectLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <>
      <BreadcrumbNav />
      {children}
    </>
    );
}

