'use client';

import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

// Define the type for a single key
interface Key {
  id: number;
  colSpan: number;
  color: string;
}

// Initial state, structured by rows
const initialKeyRows: Key[][] = [
  [
    { id: 1, colSpan: 2, color: '#ffffff' },
    { id: 2, colSpan: 2, color: '#ffffff' },
    { id: 3, colSpan: 2, color: '#ffffff' },
    { id: 4, colSpan: 2, color: '#ffffff' },
    { id: 5, colSpan: 2, color: '#ffffff' },
    { id: 6, colSpan: 2, color: '#ffffff' },
  ],
  [
    { id: 7, colSpan: 2, color: '#ffffff' },
    { id: 8, colSpan: 3, color: '#ffffff' },
    { id: 9, colSpan: 2, color: '#ffffff' },
    { id: 10, colSpan: 3, color: '#ffffff' },
    { id: 11, colSpan: 2, color: '#ffffff' },
  ],
  [
    { id: 12, colSpan: 8, color: '#ffffff' },
    { id: 13, colSpan: 2, color: '#ffffff' },
    { id: 14, colSpan: 2, color: '#fde047' }, // bg-yellow-300
  ],
  [
    { id: 15, colSpan: 2, color: '#93c5fd' }, // bg-blue-300
    { id: 16, colSpan: 2, color: '#fca5a5' }, // bg-red-300
    { id: 17, colSpan: 4, color: '#86efac' }, // bg-green-300
    { id: 18, colSpan: 4, color: '#93c5fd' }, // bg-blue-300
  ],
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

const MAX_COL_SPAN = 12;
const MIN_COL_SPAN = 1;

export default function Home() {
  const [keyRows, setKeyRows] = useState<Key[][]>(initialKeyRows);

  const handleColorChange = (keyId: number, color: string) => {
    setKeyRows((prevRows) =>
      prevRows.map((row) =>
        row.map((key) => (key.id === keyId ? { ...key, color } : key))
      )
    );
  };

  const handleWidthChange = (keyId: number, newWidth: number) => {
    // Ensure new width is within bounds
    const clampedWidth = Math.max(MIN_COL_SPAN, Math.min(MAX_COL_SPAN, newWidth));

    setKeyRows((prevRows) => {
      const newRows: Key[][] = JSON.parse(JSON.stringify(prevRows));
      
      const rowIndex = newRows.findIndex(row => row.some(key => key.id === keyId));
      if (rowIndex === -1) return newRows;

      const row = newRows[rowIndex];
      const keyIndex = row.findIndex(key => key.id === keyId);
      if (keyIndex === -1) return newRows;
      
      // Update the target key's width
      row[keyIndex].colSpan = clampedWidth;

      let currentRowSpan = row.reduce((sum, key) => sum + key.colSpan, 0);
      
      // Adjust other keys if row exceeds max width
      let i = 0;
      while (currentRowSpan > MAX_COL_SPAN && i < row.length) {
        const adjustIndex = (keyIndex + 1 + i) % row.length;
        if (adjustIndex !== keyIndex) {
          const keyToAdjust = row[adjustIndex];
          const overflow = currentRowSpan - MAX_COL_SPAN;
          const reduction = Math.min(keyToAdjust.colSpan - MIN_COL_SPAN, overflow);
          
          if (reduction > 0) {
            keyToAdjust.colSpan -= reduction;
            currentRowSpan -= reduction;
          }
        }
        i++;
      }

      newRows[rowIndex] = row.filter(key => key.colSpan > 0);
      
      return newRows;
    });
  };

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
                      <PopoverContent className="w-auto p-4">
                        <div className="flex flex-col gap-4">
                          <div className="flex flex-wrap gap-2">
                            {colors.map((color) => (
                              <Button
                                key={color}
                                className="h-8 w-8 rounded-full border"
                                style={{ backgroundColor: color }}
                                onClick={() => handleColorChange(key.id, color)}
                              />
                            ))}
                          </div>
                           <div className="flex justify-between gap-2">
                            <Button variant="outline" className="flex-1" onClick={() => handleWidthChange(key.id, key.colSpan + 1)}>宽一点</Button>
                            <Button variant="outline" className="flex-1" onClick={() => handleWidthChange(key.id, key.colSpan - 1)}>窄一点</Button>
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
