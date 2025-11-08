export const printers = [
    {
        name: 'OfficeJet Pro 9015e',
        model: 'HP',
        status: 'Online',
        ipAddress: '192.168.1.101',
        tonerLevel: 85,
    },
    {
        name: 'EcoTank ET-2720',
        model: 'Epson',
        status: 'Error',
        ipAddress: '192.168.1.102',
        tonerLevel: 95,
    },
    {
        name: 'LaserJet M479fdw',
        model: 'HP',
        status: 'Online',
        ipAddress: '192.168.1.103',
        tonerLevel: 25,
    },
    {
        name: 'PIXMA TR4520',
        model: 'Canon',
        status: 'Offline',
        ipAddress: '192.168.1.104',
        tonerLevel: 60,
    },
    {
        name: 'Brother HL-L2395DW',
        model: 'Brother',
        status: 'Online',
        ipAddress: '192.168.1.105',
        tonerLevel: 5,
    },
];

export const stats = [
    {
        label: 'Total Printers Online',
        value: '42',
        color: 'text-success',
    },
    {
        label: 'Printers with Errors',
        value: '3',
        color: 'text-danger',
    },
    {
        label: 'Low Toner Alerts',
        value: '8',
        color: 'text-warning',
    },
    {
        label: 'Pages Printed (Month)',
        value: '12,450',
        color: 'text-text-light',
    },
];

export const printVolume = [60, 80, 50, 30, 70, 20, 15];
