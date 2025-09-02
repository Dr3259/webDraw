'use client';

import React from 'react';
import { cn } from '@/lib/utils';

const Key = ({
  className,
  children,
  onClick,
}: {
  className?: string;
  children?: React.ReactNode;
  onClick?: () => void;
}) => (
  <button
    onClick={onClick}
    className={cn(
      'flex h-24 items-center justify-center rounded-xl border-2 border-gray-200 bg-white transition-colors hover:bg-gray-200',
      className
    )}
  >
    {children}
  </button>
);

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-7xl">
        <h1 className="mb-4 text-center text-4xl font-bold">KeyPad</h1>
        <div className="relative mb-8 flex flex-col items-center justify-center">
          <div className="w-full space-y-4 rounded-2xl bg-gray-100 p-6 shadow-inner">
            <div className="grid grid-cols-12 gap-4">
              <Key className="col-span-2" />
              <Key className="col-span-2" />
              <Key className="col-span-2" />
              <Key className="col-span-2" />
              <Key className="col-span-2" />
              <Key className="col-span-2" />
            </div>
            <div className="grid grid-cols-12 gap-4">
              <Key className="col-span-2" />
              <Key className="col-span-3" />
              <Key className="col-span-2" />
              <Key className="col-span-3" />
              <Key className="col-span-2" />
            </div>
            <div className="grid grid-cols-12 gap-4">
              <Key className="col-span-8" />
              <Key className="col-span-2" />
              <Key className="col-span-2 bg-yellow-300" />
            </div>
            <div className="grid grid-cols-12 gap-4">
              <Key className="col-span-2 bg-blue-300" />
              <Key className="col-span-2 bg-red-300" />
              <Key className="col-span-4 bg-green-300" />
              <Key className="col-span-4 bg-blue-300" />
            </div>
          </div>
          <div className="absolute flex flex-col items-center text-center"></div>
        </div>
      </div>
    </main>
  );
}