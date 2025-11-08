import React from 'react';
import DetailedUsageReportTable from '../components/DetailedUsageReportTable';

const Reports = () => {
    return (
        <div className="mx-auto max-w-7xl space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <h1 className="text-3xl font-bold tracking-tight">Reports</h1>
            </div>
            <DetailedUsageReportTable />
        </div>
    );
};

export default Reports;
