'use client';

import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { useState } from 'react';

const initialKeys = [
  // Row 1
  { id: 1, colSpan: 2, color: '#ffffff' },
  { id: 2, colSpan: 2, color: '#ffffff' },
  { id: 3, colSpan: 2, color: '#ffffff' },
  { id: 4, colSpan: 2, color: '#ffffff' },
  { id: 5, colSpan: 2, color: '#ffffff' },
  { id: 6, colSpan: 2, color: '#ffffff' },
  // Row 2
  { id: 7, colSpan: 2, color: '#ffffff' },
  { id: 8, colSpan: 3, color: '#ffffff' },
  { id: 9, colSpan: 2, color: '#ffffff' },
  { id: 10, colSpan: 3, color: '#ffffff' },
  { id: 11, colSpan: 2, color: '#ffffff' },
  // Row 3
  { id: 12, colSpan: 8, color: '#ffffff' },
  { id: 13, colSpan: 2, color: '#ffffff' },
  { id: 14, colSpan: 2, color: '#fde047' }, // bg-yellow-300
  // Row 4
  { id: 15, colSpan: 2, color: '#93c5fd' }, // bg-blue-300
  { id: 16, colSpan: 2, color: '#fca5a5' }, // bg-red-300
  { id: 17, colSpan: 4, color: '#86efac' }, // bg-green-300
  { id: 18, colSpan: 4, color: '#93c5fd' }, // bg-blue-300
];

const colors = [
  '#ffffff', // white
  '#e5e7eb', // gray-200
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

  const handleWidthChange = (keyId: number, newWidth: number[]) => {
    setKeys(
      keys.map((key) =>
        key.id === keyId ? { ...key, colSpan: newWidth[0] } : key
      )
    );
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
                {row.map((key) => {
                  const gridColSpan = `col-span-${key.colSpan}`;
                  return (
                    <Popover key={key.id}>
                      <PopoverTrigger
                        className={`flex h-24 cursor-pointer items-center justify-center rounded-xl border-2 border-gray-200 bg-white transition-colors hover:bg-gray-200 ${gridColSpan}`}
                        style={{ backgroundColor: key.color }}
                      />
                      <PopoverContent className="w-auto p-2">
                        <div className="flex flex-col gap-4">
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
                          <div className="px-2">
                            <Slider
                              defaultValue={[key.colSpan]}
                              max={12}
                              min={1}
                              step={1}
                              onValueChange={(value) =>
                                handleWidthChange(key.id, value)
                              }
                            />
                          </div>
                        </div>
                      </PopoverContent>
                    </Popover>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}