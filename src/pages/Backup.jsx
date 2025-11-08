import React, { useState } from 'react';
import CreateBackupForm from '../components/CreateBackupForm';
import AvailableBackupsTable from '../components/AvailableBackupsTable';

const Backup = () => {
    const [mode, setMode] = useState('create'); // 'create' or 'restore'

    return (
        <div className="mx-auto max-w-7xl">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div className="flex min-w-72 flex-col gap-1">
                    <p className="text-slate-900 dark:text-white text-4xl font-black leading-tight tracking-[-0.033em]">Copier Configuration Management</p>
                    <p className="text-slate-500 dark:text-slate-400 text-base font-normal leading-normal">Backup, restore, and push configurations to your copiers.</p>
                </div>
            </div>
            <div className="flex mb-8">
                <div className="flex h-10 w-full max-w-md items-center justify-center rounded-lg bg-slate-200/80 dark:bg-slate-800 p-1">
                    <label className={`flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-md px-2 ${mode === 'create' ? 'bg-white shadow-sm text-slate-900 dark:bg-slate-700 dark:text-white' : 'text-slate-500 dark:text-slate-400'} text-sm font-medium leading-normal transition-colors`}>
                        <span className="truncate">Create Backup</span>
                        <input
                            checked={mode === 'create'}
                            onChange={() => setMode('create')}
                            className="invisible w-0"
                            name="backup-restore-toggle"
                            type="radio"
                            value="Create Backup"
                        />
                    </label>
                    <label className={`flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-md px-2 ${mode === 'restore' ? 'bg-white shadow-sm text-slate-900 dark:bg-slate-700 dark:text-white' : 'text-slate-500 dark:text-slate-400'} text-sm font-medium leading-normal transition-colors`}>
                        <span className="truncate">Restore from Backup</span>
                        <input
                            checked={mode === 'restore'}
                            onChange={() => setMode('restore')}
                            className="invisible w-0"
                            name="backup-restore-toggle"
                            type="radio"
                            value="Restore from Backup"
                        />
                    </label>
                </div>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                {mode === 'create' && <CreateBackupForm />}
                <AvailableBackupsTable />
            </div>
        </div>
    );
};

export default Backup;
