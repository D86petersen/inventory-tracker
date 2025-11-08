import React from 'react';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

const UsageTrendsChart = () => {
    const data = {
        labels: Array.from({ length: 30 }, (_, i) => `${i + 1}`),
        datasets: [
            {
                label: 'Pages Printed',
                data: [
                    210, 250, 230, 300, 320, 280, 350, 400, 380, 420, 450, 410, 390, 500, 480, 520, 550, 530, 500, 480,
                    510, 530, 560, 540, 580, 600, 590, 620, 650, 630,
                ],
                borderColor: '#005A9C',
                backgroundColor: 'rgba(0, 90, 156, 0.1)',
                borderWidth: 2,
                pointRadius: 0,
                pointHoverRadius: 6,
                pointBackgroundColor: '#005A9C',
                tension: 0.4,
                fill: true,
            },
        ],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false,
            },
        },
        scales: {
            y: {
                beginAtZero: true,
            },
            x: {
                grid: {
                    display: false,
                },
            },
        },
    };

    return (
        <div className="lg:col-span-2 rounded-lg border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h3 className="text-lg font-semibold">Usage Trends</h3>
                    <p className="text-sm text-text-light/70 dark:text-text-dark/70">Pages printed over the last 30 days</p>
                </div>
                <div className="flex items-center gap-2 rounded-lg border border-border-light dark:border-border-dark p-1 text-sm">
                    <button className="px-3 py-1 rounded-md bg-primary/10 text-primary font-medium">Monthly</button>
                    <button className="px-3 py-1 rounded-md hover:bg-primary/10 transition-colors">Weekly</button>
                    <button className="px-3 py-1 rounded-md hover:bg-primary/10 transition-colors">Daily</button>
                </div>
            </div>
            <div className="mt-4 h-64">
                <Line data={data} options={options} />
            </div>
        </div>
    );
};

export default UsageTrendsChart;
