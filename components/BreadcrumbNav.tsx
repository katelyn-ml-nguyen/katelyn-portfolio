'use client';
import React from 'react';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { usePathname } from 'next/navigation';
import { breadcrumbRegistry } from "@/content/breadcrumbRegistry";

function resolveBreadcrumbTrail(path: string): { label: string; href: string }[] {
  const segments = path.split("/").filter(Boolean);
  const trail: { label: string; href: string }[] = [];

  let currentPath = "";
  let currentNode = breadcrumbRegistry[`/${segments[0]}`];

  if (!currentNode) return trail;

  trail.push({ label: currentNode.label, href: currentNode.href });
  currentPath = currentNode.href;

  for (let i = 1; i < segments.length; i++) {
    currentPath += `/${segments[i]}`;
    const child = currentNode.children?.find(c => c.href === currentPath);
    if (!child) break;
    trail.push({ label: child.label, href: child.href });
    currentNode = child;
  }

  return trail;
}

export default function BreadcrumbNav() {
  const pathname = usePathname();
  const breadcrumbsToShow = [
    { label: 'Home', href: '/' },
    ...resolveBreadcrumbTrail(pathname),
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
