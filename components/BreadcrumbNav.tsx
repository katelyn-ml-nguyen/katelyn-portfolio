'use client';
import React from 'react';

import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator } from '@/components/ui/breadcrumb'; // adjust to your actual import
import { usePathname } from 'next/navigation';

const allBreadcrumbs = [
  { label: 'Home', href: '/' },
  { label: 'Experience', href: '/experience' },
  { label: 'HP Inc.', href: '/experience/HPInc' },
  { label: 'MS Directional', href: '/experience/MSDirectional' },
  { label: 'Texas A&M', href: '/experience/PeerTeacher' },
];

export default function BreadcrumbNav() {
  const pathname = usePathname();

  // Find the active subpage
  const activeSub = allBreadcrumbs
  .filter(crumb => pathname.startsWith(crumb.href) && crumb.href !== '/' && crumb.href !== '/experience')
  .sort((a, b) => b.href.length - a.href.length)[0]; // longest match


  // Build the breadcrumb trail
  const breadcrumbsToShow = [
    { label: 'Home', href: '/' },
    { label: 'Experience', href: '/experience' },
    ...(activeSub ? [activeSub] : []),
  ];

  return (
    <Breadcrumb className="flex items-center gap-2 list-none m-5">
        {breadcrumbsToShow.map((crumb, index) => (
            <React.Fragment key={index}>
            <BreadcrumbItem className="flex items-center">
                <BreadcrumbLink href={crumb.href}>{crumb.label}</BreadcrumbLink>
            </BreadcrumbItem>
            {index < breadcrumbsToShow.length - 1 && (
                <BreadcrumbSeparator className="mx-1">~&gt;</BreadcrumbSeparator>
            )}
            </React.Fragment>
        ))}
    </Breadcrumb>

  );
}
