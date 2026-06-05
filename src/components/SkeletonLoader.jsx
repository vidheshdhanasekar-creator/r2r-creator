import React from 'react';

export default function SkeletonLoader({ type = 'card', count = 1 }) {
  const renderItem = (index) => {
    switch (type) {
      case 'stat':
        return (
          <div key={index} className="card-theme p-6 animate-pulse">
            <div className="flex justify-between items-center mb-4">
              <div className="h-4 w-24 bg-slate-200 dark:bg-slate-700 rounded" />
              <div className="h-8 w-8 bg-slate-200 dark:bg-slate-700 rounded-full" />
            </div>
            <div className="h-8 w-16 bg-slate-200 dark:bg-slate-700 rounded mb-2" />
            <div className="h-3 w-32 bg-slate-200 dark:bg-slate-700 rounded" />
          </div>
        );
      case 'booking':
        return (
          <div key={index} className="card-theme p-6 animate-pulse space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <div className="h-5 w-32 bg-slate-200 dark:bg-slate-700 rounded mb-2" />
                <div className="h-4 w-24 bg-slate-200 dark:bg-slate-700 rounded" />
              </div>
              <div className="h-6 w-20 bg-slate-200 dark:bg-slate-700 rounded-full" />
            </div>
            <div className="space-y-2 pt-2 border-t border-theme">
              <div className="h-3.5 w-full bg-slate-200 dark:bg-slate-700 rounded" />
              <div className="h-3.5 w-2/3 bg-slate-200 dark:bg-slate-700 rounded" />
            </div>
            <div className="flex gap-2 pt-2">
              <div className="h-9 flex-1 bg-slate-200 dark:bg-slate-700 rounded-xl" />
              <div className="h-9 w-24 bg-slate-200 dark:bg-slate-700 rounded-xl" />
            </div>
          </div>
        );
      case 'portfolio':
        return (
          <div key={index} className="animate-pulse space-y-3">
            <div className="aspect-[4/5] bg-slate-200 dark:bg-slate-700 rounded-20 w-full" />
            <div className="h-4 w-3/4 bg-slate-200 dark:bg-slate-700 rounded" />
            <div className="h-3.5 w-1/2 bg-slate-200 dark:bg-slate-700 rounded" />
          </div>
        );
      case 'line':
      default:
        return (
          <div key={index} className="space-y-2 py-1 animate-pulse">
            <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-3/4" />
            <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/2" />
          </div>
        );
    }
  };

  return (
    <>
      {Array.from({ length: count }).map((_, i) => renderItem(i))}
    </>
  );
}
