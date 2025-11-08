import React from 'react';
import { settingsMapping } from '../data/settingsMappingData';

const getStatusInfo = (status) => {
    switch (status) {
        case 'Mapped':
            return { icon: 'check_circle', color: 'text-success', text: 'Mapped' };
        case 'Review':
            return { icon: 'warning', color: 'text-warning', text: 'Review' };
        case 'No Match':
            return { icon: 'cancel', color: 'text-danger', text: 'No Match' };
        default:
            return { icon: '', color: '', text: '' };
    }
};

const SettingsMappingTable = () => {
    return (
        <div className="mt-8 rounded-xl border border-neutral-border/50 bg-white dark:border-neutral-border/20 dark:bg-gray-900/50">
            <div className="flex flex-wrap items-center justify-between gap-4 p-6">
                <h2 className="text-xl font-bold text-gray-800 dark:text-white">Settings Mapping</h2>
                <div className="flex items-center gap-3">
                    <div className="relative min-w-64">
                        <span className="material-symbols-outlined pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">search</span>
                        <input
                            className="form-input w-full rounded-lg border-neutral-border bg-background-light py-2 pl-10 pr-4 text-sm focus:border-primary focus:ring-primary dark:border-neutral-border/40 dark:bg-background-dark dark:text-gray-300"
                            placeholder="Find a setting..."
                            type="text"
                        />
                    </div>
                    <button className="flex h-9 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-lg bg-gray-200/80 px-4 text-sm font-bold text-neutral-text hover:bg-gray-300/80 dark:bg-white/10 dark:text-white dark:hover:bg-white/20">
                        <span className="material-symbols-outlined text-base">auto_awesome</span>
                        <span>Run Auto-Map</span>
                    </button>
                </div>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                    <thead className="border-b border-t border-neutral-border/50 bg-background-light text-xs uppercase text-gray-500 dark:border-neutral-border/20 dark:bg-background-dark/50 dark:text-gray-400">
                        <tr>
                            <th className="px-6 py-3 font-semibold" scope="col">Source Setting (HP LaserJet Pro)</th>
                            <th className="px-6 py-3 font-semibold" scope="col">Destination Setting (Canon imageRUNNER)</th>
                            <th className="w-24 px-6 py-3 font-semibold" scope="col">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {settingsMapping.map((setting, index) => {
                            const statusInfo = getStatusInfo(setting.status);
                            return (
                                <tr key={index} className="border-b bg-white dark:border-neutral-border/20 dark:bg-gray-900/50">
                                    <td className="px-6 py-4 font-medium text-neutral-text dark:text-gray-300">{setting.source}</td>
                                    <td className="px-6 py-4">
                                        {setting.status === 'Review' ? (
                                            <select className="form-select w-full rounded-md border-warning bg-warning/10 text-xs text-neutral-text focus:border-warning focus:ring-warning dark:border-warning/50 dark:bg-warning/20 dark:text-gray-200">
                                                <option>Select a mapping...</option>
                                                <option>Multi-purpose Tray</option>
                                                <option>Cassette 2</option>
                                            </select>
                                        ) : setting.status === 'No Match' ? (
                                            <span className="text-gray-500 dark:text-gray-400">{setting.destination}</span>
                                        ) : (
                                            <select className="form-select w-full rounded-md border-neutral-border bg-background-light text-xs focus:border-primary focus:ring-primary dark:border-neutral-border/40 dark:bg-background-dark dark:text-gray-300">
                                                <option>{setting.destination}</option>
                                                <option>1-Sided Printing</option>
                                            </select>
                                        )}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className={`flex items-center gap-2 ${statusInfo.color}`} title={statusInfo.text}>
                                            <span className="material-symbols-outlined text-xl">{statusInfo.icon}</span>
                                            <span className="hidden sm:inline">{statusInfo.text}</span>
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default SettingsMappingTable;
