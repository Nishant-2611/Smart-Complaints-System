import React from 'react';

const Skeleton = ({ className, variant = 'rect' }) => {
    const baseClass = "animate-pulse bg-gray-200 dark:bg-slate-700 rounded-md";
    const variantClass = variant === 'circle' ? "rounded-full" : "rounded-lg";
    
    return (
        <div className={`${baseClass} ${variantClass} ${className}`}></div>
    );
};

export const CardSkeleton = () => (
    <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-slate-700 flex flex-col justify-between h-36">
        <div className="flex justify-between items-start">
            <Skeleton className="w-8 h-8" />
            <Skeleton className="w-12 h-4" />
        </div>
        <div className="space-y-2">
            <Skeleton className="w-20 h-3" />
            <Skeleton className="w-16 h-8" />
        </div>
    </div>
);

export const TableRowSkeleton = ({ cols = 5 }) => (
    <tr className="border-b border-gray-50 dark:border-slate-700">
        {Array(cols).fill(0).map((_, i) => (
            <td key={i} className="px-6 py-4">
                <Skeleton className="h-4 w-full" />
            </td>
        ))}
    </tr>
);

export default Skeleton;
