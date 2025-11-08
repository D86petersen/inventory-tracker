import React from 'react';
import { usageReport } from '../data/usageReportData';

const getJobTypeClass = (jobType) => {
    switch (jobType) {
        case 'Color':
            return 'bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-200';
        case 'B&W':
            return 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200';
        case 'Scan':
            return 'bg-purple-100 dark:bg-purple-900/50 text-purple-800 dark:text-purple-200';
        case 'Copy':
            return 'bg-green-100 dark:bg-green-900/50 text-green-800 dark:text-green-200';
        default:
            return '';
    }
};

const DetailedUsageReportTable = () => {
    return (
        <div className="rounded-lg border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark">
            <div className="p-6 border-b border-border-light dark:border-border-dark">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h3 className="text-lg font-semibold">Detailed Usage Report</h3>
                        <p className="text-sm text-text-light/70 dark:text-text-dark/70">Track print jobs across users and printers.</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium border rounded-lg border-border-light dark:border-border-dark hover:bg-primary/10 transition-colors">
                            <span className="material-symbols-outlined text-base">filter_list</span>
                            <span>Filter</span>
                        </button>
                        <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white rounded-lg bg-primary hover:bg-primary/90 transition-colors">
                            <span className="material-symbols-outlined text-base">download</span>
                            <span>Export</span>
                        </button>
                    </div>
                </div>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="border-b border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark/50">
                        <tr>
                            <th className="px-6 py-3 font-medium" scope="col">User</th>
                            <th className="px-6 py-3 font-medium" scope="col">Printer</th>
                            <th className="px-6 py-3 font-medium" scope="col">Pages</th>
                            <th className="px-6 py-3 font-medium" scope="col">Copies</th>
                            <th className="px-6 py-3 font-medium" scope="col">Job Type</th>
                            <th className="px-6 py-3 font-medium" scope="col">Date & Time</th>
                        </tr>
                    </thead>
                    <tbody>
                        {usageReport.map((job, index) => (
                            <tr key={index} className="border-b border-border-light dark:border-border-dark">
                                <td className="px-6 py-4 whitespace-nowrap font-medium">{job.user}</td>
                                <td className="px-6 py-4 whitespace-nowrap">{job.printer}</td>
                                <td className="px-6 py-4 whitespace-nowrap">{job.pages}</td>
                                <td className="px-6 py-4 whitespace-nowrap">{job.copies}</td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${getJobTypeClass(job.jobType)}`}>
                                        {job.jobType}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-text-light/70 dark:text-text-dark/70">{job.dateTime}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="p-4 border-t border-border-light dark:border-border-dark text-center">
                <a className="text-sm font-medium text-primary hover:underline" href="#">View All Reports</a>
            </div>
        </div>
    );
};

export default DetailedUsageReportTable;
