import React from 'react';

const CreateBackupForm = () => {
    return (
        <div className="col-span-1 md:col-span-1">
            <h2 className="text-slate-900 dark:text-white text-[22px] font-bold leading-tight tracking-[-0.015em] pb-2">Create a New Backup</h2>
            <p className="text-slate-500 dark:text-slate-400 text-base font-normal leading-normal pb-6">Select a source copier, give your backup a name, and add an optional description.</p>
            <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300" htmlFor="source-copier">Select Source Copier</label>
                    <select className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-primary focus:ring-primary dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-primary" id="source-copier">
                        <option>Select a copier...</option>
                        <option>Main Office - Sharp MX-4071</option>
                        <option>Warehouse - HP LaserJet M608</option>
                        <option>Marketing - Canon C5535i</option>
                        <option>Finance Dept - Xerox B215</option>
                    </select>
                </div>
                <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300" htmlFor="backup-name">Backup Name</label>
                    <input className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-primary focus:ring-primary dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-primary" id="backup-name" placeholder="e.g., Q3-Finance-Settings" type="text" />
                </div>
                <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300" htmlFor="backup-description">Description (Optional)</label>
                    <textarea className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-primary focus:ring-primary dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-primary" id="backup-description" placeholder="Add a short description..." rows="4"></textarea>
                </div>
                <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                    <span className="material-symbols-outlined text-base">save</span>
                    Create Backup
                </button>
            </div>
        </div>
    );
};

export default CreateBackupForm;
