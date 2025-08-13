'use client';
import React from 'react';

import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator } from '@/components/ui/breadcrumb'; // adjust to your actual import
import { usePathname } from 'next/navigation';

import { breadcrumbRegistry } from "@/content/breadcrumbRegistry";

export default function BreadcrumbNav() {
  const pathname = usePathname();

  // All breadcrumb lists mapped to their base paths
  const allBreadcrumbs = Object.entries(breadcrumbRegistry).map(([base, { label, crumbs }]) => ({
    base,
    label,
    crumbs,
  }));


  // Find the best matching section
  const matchedSection = allBreadcrumbs
    .filter(section => pathname.startsWith(section.base))
    .sort((a, b) => b.base.length - a.base.length)[0]; // longest match

  // Filter out crumbs that are '/' or the base itself
  const activeSub = matchedSection?.crumbs
    .filter(crumb =>
      pathname.startsWith(crumb.href) &&
      crumb.href !== '/' &&
      crumb.href !== matchedSection.base
    )
    .sort((a, b) => b.href.length - a.href.length)[0];

  // Build the breadcrumb trail
  const breadcrumbsToShow = [
    { label: 'Home', href: '/' },
    ...(matchedSection ? [{ label: matchedSection.label, href: matchedSection.base }] : []),
    ...(activeSub ? [activeSub] : []),
  ];

  return (
    <Breadcrumb className="flex items-center gap-2 list-none m-5 mt-15">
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