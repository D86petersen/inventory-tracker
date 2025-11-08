import React from 'react';
import SourceDestinationPanels from '../components/SourceDestinationPanels';
import SettingsMappingTable from '../components/SettingsMappingTable';

const SettingsConversion = () => {
    return (
        <div>
            <header className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-border/50 pb-6 dark:border-neutral-border/20">
                <div className="flex flex-col gap-1">
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Printer Settings Conversion & Mapping</h1>
                    <p className="text-base font-normal text-gray-500 dark:text-gray-400">Convert and map settings or profiles between different printer manufacturers.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="flex h-10 cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-gray-200/80 px-4 text-sm font-bold text-neutral-text hover:bg-gray-300/80 dark:bg-white/10 dark:text-white dark:hover:bg-white/20">
                        <span>Save as New Profile</span>
                    </button>
                    <button className="flex h-10 cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-primary px-4 text-sm font-bold text-white hover:bg-primary/90">
                        <span>Apply Settings</span>
                    </button>
                </div>
            </header>
            <SourceDestinationPanels />
            <SettingsMappingTable />
            <div className="mt-8 rounded-xl border border-neutral-border/50 bg-white p-5 dark:border-neutral-border/20 dark:bg-gray-900/50">
                <details>
                    <summary className="flex cursor-pointer list-none items-center justify-between font-medium">
                        <h3 className="text-lg font-bold text-gray-800 dark:text-white">Conversion Summary</h3>
                        <div className="flex items-center gap-4 text-sm">
                            <span className="flex items-center gap-1.5 text-success"><span className="material-symbols-outlined text-lg">check_circle</span>42 mapped</span>
                            <span className="flex items-center gap-1.5 text-warning"><span className="material-symbols-outlined text-lg">warning</span>5 require review</span>
                            <span className="flex items-center gap-1.5 text-danger"><span className="material-symbols-outlined text-lg">cancel</span>2 incompatible</span>
                            <span className="material-symbols-outlined transition-transform duration-200">expand_more</span>
                        </div>
                    </summary>
                    <div className="mt-4 border-t border-neutral-border/50 pt-4 dark:border-neutral-border/20">
                        <p className="text-sm text-gray-600 dark:text-gray-400">Detailed log of changes, warnings, and errors will be displayed here upon applying the conversion.</p>
                    </div>
                </details>
            </div>
        </div>
    );
};

export default SettingsConversion;
