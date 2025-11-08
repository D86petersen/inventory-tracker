import React from 'react';
import { backups } from '../data/backupsData';

const AvailableBackupsTable = () => {
    return (
        <div className="col-span-1 md:col-span-2">
            <div className="flex items-center justify-between pb-2">
                <h2 className="text-slate-900 dark:text-white text-[22px] font-bold leading-tight tracking-[-0.015em]">Available Backups</h2>
                <div className="relative">
                    <span className="material-symbols-outlined pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">search</span>
                    <input
                        className="w-64 rounded-lg border border-slate-300 bg-white py-2 pl-10 pr-4 text-sm text-slate-900 shadow-sm focus:border-primary focus:ring-primary dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                        placeholder="Search backups..."
                        type="search"
                    />
                </div>
            </div>
            <p className="text-slate-500 dark:text-slate-400 text-base font-normal leading-normal pb-6">Select a backup to restore, download, or delete.</p>
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/50">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800 text-sm">
                        <thead className="bg-slate-50 dark:bg-slate-800/50">
                            <tr>
                                <th className="py-3.5 pl-4 pr-3 text-left font-semibold text-slate-900 dark:text-white" scope="col">Backup Name</th>
                                <th className="px-3 py-3.5 text-left font-semibold text-slate-900 dark:text-white" scope="col">Source Copier</th>
                                <th className="px-3 py-3.5 text-left font-semibold text-slate-900 dark:text-white" scope="col">Date Created</th>
                                <th className="relative py-3.5 pl-3 pr-4" scope="col"><span className="sr-only">Actions</span></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                            {backups.map((backup, index) => (
                                <tr key={index}>
                                    <td className="whitespace-nowrap py-4 pl-4 pr-3 text-slate-900 dark:text-slate-200">
                                        <div className="font-medium">{backup.name}</div>
                                        <div className="mt-1 text-slate-500">{backup.description}</div>
                                    </td>
                                    <td className="whitespace-nowrap px-3 py-4 text-slate-500 dark:text-slate-400">{backup.sourceCopier}</td>
                                    <td className="whitespace-nowrap px-3 py-4 text-slate-500 dark:text-slate-400">{backup.dateCreated}</td>
                                    <td className="whitespace-nowrap py-4 pl-3 pr-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <button className="flex items-center justify-center size-8 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-300">
                                                <span className="material-symbols-outlined text-lg">download</span>
                                            </button>
                                            <button className="flex items-center justify-center size-8 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-300">
                                                <span className="material-symbols-outlined text-lg">settings_backup_restore</span>
                                            </button>
                                            <button className="flex items-center justify-center size-8 rounded-lg text-red-500 hover:bg-red-50 hover:text-red-700 dark:hover:bg-red-500/10 dark:hover:text-red-400">
                                                <span className="material-symbols-outlined text-lg">delete</span>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AvailableBackupsTable;
