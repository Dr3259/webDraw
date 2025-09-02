'use client';

import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Button } from '@/components/ui/button';

const Key = ({
  className,
  children,
  onClick,
  style,
}: {
  className?: string;
  children?: React.ReactNode;
  onClick?: () => void;
  style?: React.CSSProperties;
}) => (
  <button
    onClick={onClick}
    style={style}
    className={cn(
      'flex h-24 items-center justify-center rounded-xl border-2 border-gray-200 bg-white transition-colors hover:bg-gray-200',
      className
    )}
  >
    {children}
  </button>
);

const initialKeys = [
  // Row 1
  { id: 1, className: 'col-span-2', color: 'white' },
  { id: 2, className: 'col-span-2', color: 'white' },
  { id: 3, className: 'col-span-2', color: 'white' },
  { id: 4, className: 'col-span-2', color: 'white' },
  { id: 5, className: 'col-span-2', color: 'white' },
  { id: 6, className: 'col-span-2', color: 'white' },
  // Row 2
  { id: 7, className: 'col-span-2', color: 'white' },
  { id: 8, className: 'col-span-3', color: 'white' },
  { id: 9, className: 'col-span-2', color: 'white' },
  { id: 10, className: 'col-span-3', color: 'white' },
  { id: 11, className: 'col-span-2', color: 'white' },
  // Row 3
  { id: 12, className: 'col-span-8', color: 'white' },
  { id: 13, className: 'col-span-2', color: 'white' },
  { id: 14, className: 'col-span-2', color: '#fde047' }, // bg-yellow-300
  // Row 4
  { id: 15, className: 'col-span-2', color: '#93c5fd' }, // bg-blue-300
  { id: 16, className: 'col-span-2', color: '#fca5a5' }, // bg-red-300
  { id: 17, className: 'col-span-4', color: '#86efac' }, // bg-green-300
  { id: 18, className: 'col-span-4', color: '#93c5fd' }, // bg-blue-300
];

const colors = [
  '#ffffff', // white
  '#fde047', // yellow-300
  '#93c5fd', // blue-300
  '#fca5a5', // red-300
  '#86efac', // green-300
  '#a78bfa', // violet-400
  '#fb923c', // orange-400
];

export default function Home() {
  const [keys, setKeys] = useState(initialKeys);

  const handleColorChange = (keyId: number, color: string) => {
    setKeys(keys.map((key) => (key.id === keyId ? { ...key, color } : key)));
  };
  
  const keyRows = [
    keys.slice(0, 6),
    keys.slice(6, 11),
    keys.slice(11, 14),
    keys.slice(14, 18),
  ];

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-7xl">
        <h1 className="mb-4 text-center text-4xl font-bold">KeyPad</h1>
        <div className="relative mb-8 flex flex-col items-center justify-center">
          <div className="w-full space-y-4 rounded-2xl bg-gray-100 p-6 shadow-inner">
            {keyRows.map((row, rowIndex) => (
              <div key={rowIndex} className="grid grid-cols-12 gap-4">
                {row.map((key) => (
                  <Popover key={key.id}>
                    <PopoverTrigger asChild>
                      <Key
                        className={cn(key.className, 'cursor-pointer')}
                        style={{ backgroundColor: key.color }}
                      />
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-2">
                      <div className="flex gap-1">
                        {colors.map((color) => (
                          <Button
                            key={color}
                            className="h-8 w-8 rounded-full border"
                            style={{ backgroundColor: color }}
                            onClick={() => handleColorChange(key.id, color)}
                          />
                        ))}
                      </div>
                    </PopoverContent>
                  </Popover>
                ))}
              </div>
            ))}
          </div>
          <div className="absolute flex flex-col items-center text-center"></div>
        </div>
      </div>
    </main>
  );
}
