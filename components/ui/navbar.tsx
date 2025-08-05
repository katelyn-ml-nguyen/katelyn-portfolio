import React from 'react';
import { Button } from '@/components/ui/button'; // Example Shadcn button

export function TopNavbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm dark:bg-gray-800 dark:text-white p-4 flex justify-between items-center">
      <div className="text-xl font-bold">Your Logo</div>
      <div className="space-x-4">
        <Button variant="ghost">Home</Button>
        <Button variant="ghost">Projects</Button>
        <Button variant="ghost">About</Button>
        <Button variant="ghost">Contact</Button>
      </div>
    </nav>
  );
}