import React from 'react';

const ConsumablesStats = () => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-xl p-6 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                <p className="text-slate-600 dark:text-slate-400 text-base font-medium leading-normal">Items Low on Stock</p>
                <p className="text-orange-500 tracking-light text-3xl font-bold leading-tight">8</p>
            </div>
            <div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-xl p-6 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                <p className="text-slate-600 dark:text-slate-400 text-base font-medium leading-normal">Pending Orders</p>
                <p className="text-slate-900 dark:text-white tracking-light text-3xl font-bold leading-tight">3</p>
            </div>
            <div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-xl p-6 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                <p className="text-slate-600 dark:text-slate-400 text-base font-medium leading-normal">Estimated Monthly Cost</p>
                <p className="text-slate-900 dark:text-white tracking-light text-3xl font-bold leading-tight">$1,250.75</p>
            </div>
        </div>
    );
};

export default ConsumablesStats;
