import React from 'react';
import { printers } from '../data/mockData';

const getStatusColor = (status) => {
    switch (status) {
        case 'Online':
            return 'bg-green-500';
        case 'Offline':
            return 'bg-slate-400';
        case 'Error':
            return 'bg-red-500';
        default:
            return '';
    }
};

const PrinterList = ({ onSelectPrinter, selectedPrinter }) => {
    return (
        <aside className="flex w-full max-w-xs flex-col border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-4">
            <div className="flex items-center justify-between pb-4">
                <div className="flex flex-col">
                    <h1 className="text-base font-semibold leading-normal">All Printers</h1>
                    <p className="text-sm font-normal leading-normal text-slate-500 dark:text-slate-400">Manage all printers</p>
                </div>
            </div>
            <button className="mb-4 flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-bold text-white hover:bg-primary/90">
                <span className="material-symbols-outlined text-base">add</span>
                <span className="truncate">Add New Printer</span>
            </button>
            <div className="mb-4">
                <label className="flex flex-col h-11 w-full">
                    <div className="flex w-full flex-1 items-stretch rounded-lg">
                        <div className="flex items-center justify-center rounded-l-lg border border-r-0 border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 pl-3 text-slate-500 dark:text-slate-400">
                            <span className="material-symbols-outlined">search</span>
                        </div>
                        <input
                            className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-r-lg border border-l-0 border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 px-3 py-2.5 text-sm placeholder:text-slate-500 dark:placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary dark:focus:border-primary"
                            placeholder="Search by name or IP..."
                            value=""
                        />
                    </div>
                </label>
            </div>
            <div className="mb-4 flex gap-2 overflow-x-auto pb-2">
                <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full bg-primary/20 dark:bg-primary/30 px-3">
                    <p className="text-primary text-sm font-medium">All ({printers.length})</p>
                </button>
                <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full bg-slate-200 dark:bg-slate-800 px-3 hover:bg-slate-300 dark:hover:bg-slate-700">
                    <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Online</p>
                </button>
                <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full bg-slate-200 dark:bg-slate-800 px-3 hover:bg-slate-300 dark:hover:bg-slate-700">
                    <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Offline</p>
                </button>
                <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full bg-slate-200 dark:bg-slate-800 px-3 hover:bg-slate-300 dark:hover:bg-slate-700">
                    <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Error</p>
                </button>
            </div>
            <div className="flex flex-col gap-1 overflow-y-auto">
                {printers.map((printer, index) => (
                    <div
                        key={index}
                        className={`flex cursor-pointer items-start gap-3 rounded-lg p-3 ${selectedPrinter?.name === printer.name ? 'bg-primary/10 dark:bg-primary/20' : 'hover:bg-slate-100 dark:hover:bg-slate-800/50'}`}
                        onClick={() => onSelectPrinter(printer)}
                    >
                        <span className={`material-symbols-outlined mt-0.5 ${selectedPrinter?.name === printer.name ? 'text-primary' : ''}`}>print</span>
                        <div className="flex-1">
                            <p className={`text-sm font-medium ${selectedPrinter?.name === printer.name ? 'text-[#0d141b] dark:text-slate-50 font-semibold' : ''}`}>{printer.name}</p>
                            <div className="flex items-center gap-2">
                                <div className={`size-2 rounded-full ${getStatusColor(printer.status)}`}></div>
                                <p className="text-xs text-slate-500 dark:text-slate-400">{printer.ipAddress}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </aside>
    );
};

export default PrinterList;
