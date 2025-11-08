import React from 'react';
import { consumables } from '../data/consumablesData';

const getStockLevelColor = (level) => {
    if (level > 50) return 'bg-green-500';
    if (level > 10) return 'bg-orange-500';
    return 'bg-red-500';
};

const getStatusClass = (status) => {
    switch (status) {
        case 'OK':
            return 'bg-green-100 dark:bg-green-900/50 text-green-800 dark:text-green-300';
        case 'Low Stock':
            return 'bg-orange-100 dark:bg-orange-900/50 text-orange-800 dark:text-orange-300';
        case 'Out of Stock':
            return 'bg-red-100 dark:bg-red-900/50 text-red-800 dark:text-red-300';
        default:
            return '';
    }
};

const ConsumablesTable = () => {
    return (
        <div className="overflow-x-auto bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-sm text-left text-slate-500 dark:text-slate-400">
                <thead className="text-xs text-slate-700 dark:text-slate-300 uppercase bg-slate-50 dark:bg-slate-800">
                    <tr>
                        <th className="p-4" scope="col"><input className="form-checkbox rounded text-primary focus:ring-primary/50" type="checkbox" /></th>
                        <th className="px-6 py-3" scope="col">Consumable Name</th>
                        <th className="px-6 py-3" scope="col">Type</th>
                        <th className="px-6 py-3" scope="col">Compatible Models</th>
                        <th className="px-6 py-3" scope="col">Stock Level</th>
                        <th className="px-6 py-3" scope="col">Status</th>
                        <th className="px-6 py-3" scope="col">Last Ordered</th>
                        <th className="px-6 py-3" scope="col">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {consumables.map((item, index) => (
                        <tr key={index} className="bg-white dark:bg-slate-900 border-b dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50">
                            <td className="p-4"><input className="form-checkbox rounded text-primary focus:ring-primary/50" type="checkbox" /></td>
                            <th className="px-6 py-4 font-bold text-slate-900 dark:text-white whitespace-nowrap" scope="row">{item.name}</th>
                            <td className="px-6 py-4">{item.type}</td>
                            <td className="px-6 py-4">{item.models}</td>
                            <td className="px-6 py-4">
                                <div className="flex items-center gap-2">
                                    <div className="w-24 bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                                        <div className={`${getStockLevelColor(item.stockLevel)} h-2 rounded-full`} style={{ width: `${item.stockLevel}%` }}></div>
                                    </div>
                                    <span className="font-medium text-slate-700 dark:text-slate-300">{item.stockLevel}%</span>
                                </div>
                            </td>
                            <td className="px-6 py-4">
                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusClass(item.status)}`}>{item.status}</span>
                            </td>
                            <td className="px-6 py-4">{item.lastOrdered}</td>
                            <td className="px-6 py-4 flex gap-2">
                                <button className="font-medium text-primary hover:underline">Order Now</button>
                                <button className="font-medium text-slate-600 dark:text-slate-400 hover:underline">Edit Alerts</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ConsumablesTable;
