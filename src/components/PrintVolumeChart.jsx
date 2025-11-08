import React from 'react';
import { printVolume } from '../data/mockData';

const PrintVolumeChart = () => {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

    return (
        <div className="lg:col-span-2 flex flex-col gap-2 rounded-lg border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark p-6">
            <h3 className="text-base font-semibold">Print Volume (Last 7 Days)</h3>
            <p className="text-3xl font-bold tracking-tight">12,450 Pages</p>
            <div className="flex items-center gap-1 text-sm">
                <span className="text-success material-symbols-outlined">arrow_upward</span>
                <p className="text-success font-medium">+15%</p>
                <p className="text-text-light/70 dark:text-text-dark/70">vs. previous week</p>
            </div>
            <div className="grid min-h-[220px] grid-flow-col auto-cols-fr items-end justify-items-center gap-4 pt-4">
                {printVolume.map((volume, index) => (
                    <div key={index} className="flex w-full flex-col items-center gap-2">
                        <div
                            className={`w-full rounded-full ${index === 4 ? 'bg-primary' : 'bg-primary/20'}`}
                            style={{ height: `${volume}%` }}
                        ></div>
                        <p className={`text-xs font-bold ${index === 4 ? '' : 'text-text-light/70 dark:text-text-dark/70'}`}>
                            {days[index]}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PrintVolumeChart;
