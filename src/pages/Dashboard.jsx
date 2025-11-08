import React from 'react';
import { stats } from '../data/mockData';
import StatsCard from '../components/StatsCard';
import UsageTrendsChart from '../components/UsageTrendsChart';
import FleetStatus from '../components/FleetStatus';
import PrinterListTable from '../components/PrinterListTable';

const Dashboard = () => {
    return (
        <div className="mx-auto max-w-7xl space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <h1 className="text-3xl font-bold tracking-tight">Management Dashboard</h1>
                <div className="flex items-center gap-2">
                    <p className="text-sm text-text-light/70 dark:text-text-dark/70">Last updated: Just now</p>
                    <button className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark hover:bg-primary/10 transition-colors">
                        <span className="material-symbols-outlined text-xl">refresh</span>
                    </button>
                </div>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat, index) => (
                    <StatsCard key={index} label={stat.label} value={stat.value} color={stat.color} />
                ))}
            </div>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                <UsageTrendsChart />
                <FleetStatus />
            </div>
            <PrinterListTable />
        </div>
    );
};

export default Dashboard;
