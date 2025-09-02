import React from 'react';

const Key = ({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) => (
  <div
    className={`flex h-20 items-center justify-center rounded-xl border-2 border-gray-200 bg-white ${className}`}
  >
    {children}
  </div>
);

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-7xl">
        <div className="relative mb-8 flex flex-col items-center justify-center">
          <div className="w-full space-y-3 rounded-2xl bg-gray-100 p-5 shadow-inner">
            <div className="grid grid-cols-12 gap-3">
              <Key className="col-span-2" />
              <Key className="col-span-2" />
              <Key className="col-span-2" />
              <Key className="col-span-2" />
              <Key className="col-span-2" />
              <Key className="col-span-2" />
            </div>
            <div className="grid grid-cols-12 gap-3">
              <Key className="col-span-2" />
              <Key className="col-span-3" />
              <Key className="col-span-2" />
              <Key className="col-span-3" />
              <Key className="col-span-2" />
            </div>
            <div className="grid grid-cols-12 gap-3">
              <Key className="col-span-8" />
              <Key className="col-span-2" />
              <Key className="col-span-2 bg-yellow-300" />
            </div>
            <div className="grid grid-cols-12 gap-3">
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
