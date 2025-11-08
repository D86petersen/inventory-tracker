import React from 'react';
import { printers } from '../data/mockData';

const getTonerColor = (level) => {
    if (level > 75) return 'bg-success';
    if (level > 25) return 'bg-warning';
    return 'bg-danger';
};

const getStatusIndicator = (status) => {
    switch (status) {
        case 'Online':
            return <span className="size-2 rounded-full bg-success"></span>;
        case 'Offline':
            return <span className="size-2 rounded-full bg-slate-400"></span>;
        case 'Error':
            return <span className="size-2 rounded-full bg-danger"></span>;
        default:
            return '';
    }
};

const PrinterListTable = () => {
    return (
        <div className="overflow-hidden rounded-lg border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark">
            <div className="p-6">
                <h3 className="text-lg font-semibold">All Printers</h3>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="border-b border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark/50">
                        <tr>
                            <th className="px-6 py-3 font-medium" scope="col">Printer Name</th>
                            <th className="px-6 py-3 font-medium" scope="col">Model</th>
                            <th className="px-6 py-3 font-medium" scope="col">Status</th>
                            <th className="px-6 py-3 font-medium" scope="col">IP Address</th>
                            <th className="px-6 py-3 font-medium" scope="col">Toner Level</th>
                            <th className="px-6 py-3 font-medium text-right" scope="col">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {printers.map((printer, index) => (
                            <tr key={index} className="border-b border-border-light dark:border-border-dark">
                                <td className="px-6 py-4 whitespace-nowrap font-medium">{printer.name}</td>
                                <td className="px-6 py-4 whitespace-nowrap">{printer.model}</td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="flex items-center gap-2">
                                        {getStatusIndicator(printer.status)}
                                        {printer.status}
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">{printer.ipAddress}</td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="w-24 h-2 rounded-full bg-primary/20">
                                        <div
                                            className={`h-2 rounded-full ${getTonerColor(printer.tonerLevel)}`}
                                            style={{ width: `${printer.tonerLevel}%` }}
                                        ></div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-right">
                                    <button className="text-primary hover:underline font-medium">View</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default PrinterListTable;
