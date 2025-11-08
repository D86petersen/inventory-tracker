import React from 'react';
import ConsumablesStats from '../components/ConsumablesStats';
import ConsumablesTable from '../components/ConsumablesTable';

const Consumables = () => {
    return (
        <div className="layout-content-container flex flex-col max-w-7xl mx-auto flex-1 gap-8">
            <div className="flex flex-wrap justify-between items-start gap-4">
                <div className="flex min-w-72 flex-col gap-2">
                    <p className="text-slate-900 dark:text-white text-3xl font-bold leading-tight tracking-[-0.033em]">Consumables Management</p>
                    <p className="text-slate-500 dark:text-slate-400 text-base font-normal leading-normal">Track consumable inventory, manage orders, and set up alerts for low stock levels.</p>
                </div>
                <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] gap-2">
                    <span className="material-symbols-outlined">add</span>
                    <span className="truncate">Add New Consumable</span>
                </button>
            </div>
            <ConsumablesStats />
            <div className="flex flex-col gap-4">
                <div className="flex flex-wrap justify-between items-center gap-4 p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl">
                    <div className="flex flex-1 min-w-[300px] gap-2">
                        <label className="flex flex-col min-w-40 h-10 w-full">
                            <div className="flex w-full flex-1 items-stretch rounded-lg h-full">
                                <div className="text-slate-500 dark:text-slate-400 flex bg-background-light dark:bg-background-dark items-center justify-center pl-3 rounded-l-lg">
                                    <span className="material-symbols-outlined">search</span>
                                </div>
                                <input
                                    className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-r-lg text-slate-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border-none bg-background-light dark:bg-background-dark h-full placeholder:text-slate-500 dark:placeholder:text-slate-400 pl-2 text-sm font-normal leading-normal"
                                    placeholder="Search by name or model"
                                    value=""
                                />
                            </div>
                        </label>
                    </div>
                    <div className="flex items-center gap-2">
                        <button className="flex items-center justify-center gap-2 h-10 px-4 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-sm font-medium">
                            <span className="material-symbols-outlined text-base">filter_list</span>
                            <span>Filter by Status</span>
                            <span className="material-symbols-outlined text-base">expand_more</span>
                        </button>
                        <button className="flex items-center justify-center gap-2 h-10 px-4 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-sm font-medium">
                            <span className="material-symbols-outlined text-base">sell</span>
                            <span>Filter by Type</span>
                            <span className="material-symbols-outlined text-base">expand_more</span>
                        </button>
                        <button className="p-2 text-slate-500 dark:text-slate-400">
                            <span className="material-symbols-outlined">download</span>
                        </button>
                    </div>
                </div>
                <ConsumablesTable />
            </div>
        </div>
    );
};

export default Consumables;
