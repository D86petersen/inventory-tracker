import React from 'react';

const SourceDestinationPanels = () => {
    return (
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="flex flex-col rounded-xl border border-neutral-border/50 bg-white p-6 dark:border-neutral-border/20 dark:bg-gray-900/50">
                <h2 className="text-xl font-bold text-gray-800 dark:text-white">Source</h2>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="flex flex-col">
                        <p className="pb-2 text-sm font-medium text-neutral-text dark:text-gray-300">Select Manufacturer</p>
                        <select className="form-select w-full rounded-lg border-neutral-border bg-background-light text-sm text-neutral-text focus:border-primary focus:ring-primary dark:border-neutral-border/40 dark:bg-background-dark dark:text-gray-300 dark:focus:border-primary">
                            <option>HP</option>
                            <option>Canon</option>
                            <option>Epson</option>
                        </select>
                    </label>
                    <label className="flex flex-col">
                        <p className="pb-2 text-sm font-medium text-neutral-text dark:text-gray-300">Select Model</p>
                        <select className="form-select w-full rounded-lg border-neutral-border bg-background-light text-sm text-neutral-text focus:border-primary focus:ring-primary dark:border-neutral-border/40 dark:bg-background-dark dark:text-gray-300 dark:focus:border-primary">
                            <option>LaserJet Pro M404dn</option>
                            <option>OfficeJet 3830</option>
                        </select>
                    </label>
                </div>
                <label className="mt-4 flex flex-col">
                    <p className="pb-2 text-sm font-medium text-neutral-text dark:text-gray-300">Load Profile/Template</p>
                    <select className="form-select w-full rounded-lg border-neutral-border bg-background-light text-sm text-neutral-text focus:border-primary focus:ring-primary dark:border-neutral-border/40 dark:bg-background-dark dark:text-gray-300 dark:focus:border-primary">
                        <option>Standard Office Profile</option>
                        <option>Marketing Dept - High Quality</option>
                    </select>
                </label>
            </div>
            <div className="flex flex-col rounded-xl border border-neutral-border/50 bg-white p-6 dark:border-neutral-border/20 dark:bg-gray-900/50">
                <h2 className="text-xl font-bold text-gray-800 dark:text-white">Destination</h2>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="flex flex-col">
                        <p className="pb-2 text-sm font-medium text-neutral-text dark:text-gray-300">Select Manufacturer</p>
                        <select className="form-select w-full rounded-lg border-neutral-border bg-background-light text-sm text-neutral-text focus:border-primary focus:ring-primary dark:border-neutral-border/40 dark:bg-background-dark dark:text-gray-300 dark:focus:border-primary">
                            <option>Canon</option>
                            <option>HP</option>
                            <option>Epson</option>
                        </select>
                    </label>
                    <label className="flex flex-col">
                        <p className="pb-2 text-sm font-medium text-neutral-text dark:text-gray-300">Select Model</p>
                        <select className="form-select w-full rounded-lg border-neutral-border bg-background-light text-sm text-neutral-text focus:border-primary focus:ring-primary dark:border-neutral-border/40 dark:bg-background-dark dark:text-gray-300 dark:focus:border-primary">
                            <option>imageRUNNER Advance DX C5800i</option>
                            <option>MAXIFY GX7020</option>
                        </select>
                    </label>
                </div>
            </div>
        </div>
    );
};

export default SourceDestinationPanels;
