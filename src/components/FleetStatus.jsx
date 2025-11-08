import React from 'react';

const FleetStatus = () => {
    return (
        <div className="flex flex-col gap-6 rounded-lg border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark p-6">
            <h3 className="text-base font-semibold">Fleet Status</h3>
            <div className="flex-1 flex flex-col justify-center items-center gap-4">
                <div className="relative size-32">
                    <svg className="size-full" viewBox="0 0 36 36">
                        <path
                            className="stroke-current text-background-light dark:text-background-dark"
                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                            fill="none"
                            strokeWidth="3"
                        ></path>
                        <path
                            className="stroke-current text-success"
                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831"
                            fill="none"
                            strokeDasharray="87, 100"
                            strokeWidth="3"
                        ></path>
                        <path
                            className="stroke-current text-danger"
                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831"
                            fill="none"
                            strokeDasharray="7, 100"
                            strokeDashoffset="-87"
                            strokeWidth="3"
                        ></path>
                        <path
                            className="stroke-current text-slate-400"
                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831"
                            fill="none"
                            strokeDasharray="6, 100"
                            strokeDashoffset="-94"
                            strokeWidth="3"
                        ></path>
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-2xl font-bold">48</span>
                        <span className="text-xs text-text-light/70 dark:text-text-dark/70">Total</span>
                    </div>
                </div>
                <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-sm">
                    <div className="flex items-center gap-2">
                        <span className="size-2 rounded-full bg-success"></span>
                        <span>Online (42)</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="size-2 rounded-full bg-danger"></span>
                        <span>Error (3)</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="size-2 rounded-full bg-slate-400"></span>
                        <span>Offline (3)</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FleetStatus;
