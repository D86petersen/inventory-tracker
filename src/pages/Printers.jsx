import React, { useState } from 'react';
import PrinterList from '../components/PrinterList';
import PrinterDetails from '../components/PrinterDetails';
import { printers } from '../data/mockData';

const Printers = () => {
    const [selectedPrinter, setSelectedPrinter] = useState(printers[0]);

    return (
        <div className="flex flex-1 overflow-hidden">
            <PrinterList onSelectPrinter={setSelectedPrinter} selectedPrinter={selectedPrinter} />
            <PrinterDetails printer={selectedPrinter} />
        </div>
    );
};

export default Printers;
