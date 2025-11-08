import React from 'react';

const getStatusInfo = (status) => {
    switch (status) {
        case 'Online':
            return { color: 'text-green-600 dark:text-green-400', indicator: 'bg-green-500' };
        case 'Offline':
            return { color: 'text-slate-500 dark:text-slate-400', indicator: 'bg-slate-400' };
        case 'Error':
            return { color: 'text-red-600 dark:text-red-400', indicator: 'bg-red-500' };
        default:
            return { color: '', indicator: '' };
    }
};

const TonerBar = ({ level }) => {
    let color;
    if (level > 50) color = 'bg-green-500';
    else if (level > 20) color = 'bg-yellow-500';
    else color = 'bg-red-500';
    return (
        <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-800">
            <div className={`h-2 rounded-full ${color}`} style={{ width: `${level}%` }}></div>
        </div>
    );
};

const PrinterDetails = ({ printer }) => {
    if (!printer) {
        return (
            <section className="flex-1 flex items-center justify-center bg-background-light dark:bg-background-dark p-6">
                <p className="text-slate-500 dark:text-slate-400">Select a printer to view its details.</p>
            </section>
        );
    }

    const statusInfo = getStatusInfo(printer.status);

    return (
        <section className="flex-1 overflow-y-auto bg-background-light dark:bg-background-dark p-6">
            <div className="mx-auto max-w-4xl">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6 mb-6">
                    <div className="flex min-w-72 flex-col gap-1">
                        <p className="text-3xl font-bold leading-tight tracking-tight">{printer.name}</p>
                        <p className="text-base font-normal text-slate-500 dark:text-slate-400">Model: {printer.model}</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <button className="flex h-10 min-w-[84px] items-center justify-center gap-2 overflow-hidden rounded-lg bg-slate-200 dark:bg-slate-800 px-4 text-sm font-bold text-[#0d141b] dark:text-slate-50 hover:bg-slate-300 dark:hover:bg-slate-700">
                            <span className="material-symbols-outlined text-base">refresh</span>
                            <span className="truncate">Reboot</span>
                        </button>
                        <button className="flex h-10 min-w-[84px] items-center justify-center gap-2 overflow-hidden rounded-lg bg-red-500/10 dark:bg-red-500/20 px-4 text-sm font-bold text-red-600 dark:text-red-400 hover:bg-red-500/20 dark:hover:bg-red-500/30">
                            <span className="material-symbols-outlined text-base">delete</span>
                            <span className="truncate">Remove</span>
                        </button>
                    </div>
                </div>

                <div className="mb-6 flex gap-1 border-b border-slate-200 dark:border-slate-800">
                    <button className="border-b-2 border-primary px-4 py-2.5 text-sm font-semibold text-primary">Overview</button>
                    <button className="border-b-2 border-transparent px-4 py-2.5 text-sm font-medium text-slate-500 hover:text-[#0d141b] dark:text-slate-400 dark:hover:text-slate-50">Consumables</button>
                    <button className="border-b-2 border-transparent px-4 py-2.5 text-sm font-medium text-slate-500 hover:text-[#0d141b] dark:text-slate-400 dark:hover:text-slate-50">Settings</button>
                    <button className="border-b-2 border-transparent px-4 py-2.5 text-sm font-medium text-slate-500 hover:text-[#0d141b] dark:text-slate-400 dark:hover:text-slate-50">Usage History</button>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                    <div className="col-span-1 flex flex-col gap-6 lg:col-span-2">
                        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
                            <h3 className="mb-4 text-lg font-semibold">Device Status</h3>
                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">Status</p>
                                    <div className="flex items-center gap-2">
                                        <div className={`size-2.5 rounded-full ${statusInfo.indicator}`}></div>
                                        <p className={`font-medium ${statusInfo.color}`}>{printer.status}</p>
                                    </div>
                                </div>
                                <div>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">IP Address</p>
                                    <p className="font-medium">{printer.ipAddress}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">Location</p>
                                    <p className="font-medium">Main Office - Floor 2</p>
                                </div>
                                <div>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">Total Page Count</p>
                                    <p className="font-medium">12,482 pages</p>
                                </div>
                            </div>
                        </div>
                        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
                            <h3 className="mb-4 text-lg font-semibold">Usage History (Last 30 Days)</h3>
                            <div className="h-64 w-full">
                                <img
                                    className="h-full w-full object-contain"
                                    data-alt="Bar chart showing daily print volume"
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDzutieyo9Mi6O8iggWjVR6zJ7-cpwPwVnrQHKLlFDFJjREfJBOHsmkJ8Kqnxya1ktzoG28TQUuoRSfX_EKC6qCpG4SQ0wNxr11OMXZdmEbR8IBFTDelWN_3IzC2fezMCV7i0vxbPW85AEzYVzSEKbtgMD6plDsmMVx02hURzT8lavHEVnTnD_nS0Nz4QA09TrRbeY0VHwReMnMcjSuos6ph_nlJZHMAeN8m_3AzTpEa3bQvaFHPIll2oHqZ7GPa7jeJ-_3wkYyA_fz"
                                />
                            </div>
                        </div>
                    </div>
                    <div className="col-span-1">
                        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
                            <h3 className="mb-4 text-lg font-semibold">Consumables</h3>
                            <div className="flex flex-col gap-6">
                                <div>
                                    <div className="mb-1 flex justify-between">
                                        <p className="text-sm font-medium">Black Toner (CF258A)</p>
                                        <p className="text-sm font-medium text-green-600 dark:text-green-400">{printer.tonerLevel}%</p>
                                    </div>
                                    <TonerBar level={printer.tonerLevel} />
                                </div>
                                <div>
                                    <div className="mb-1 flex justify-between">
                                        <p className="text-sm font-medium">Imaging Drum</p>
                                        <p className="text-sm font-medium text-yellow-600 dark:text-yellow-400">22%</p>
                                    </div>
                                    <TonerBar level={22} />
                                </div>
                                <div>
                                    <div className="mb-1 flex justify-between">
                                        <p className="text-sm font-medium">Maintenance Kit</p>
                                        <p className="text-sm font-medium text-green-600 dark:text-green-400">95%</p>
                                    </div>
                                    <TonerBar level={95} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PrinterDetails;
