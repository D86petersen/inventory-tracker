import React from 'react';

const StatsCard = ({ label, value, color }) => {
    return (
        <div className="flex flex-col gap-2 rounded-lg bg-card-light dark:bg-card-dark p-6 border border-border-light dark:border-border-dark">
            <p className="text-base font-medium text-text-light/80 dark:text-text-dark/80">{label}</p>
            <p className={`text-3xl font-bold tracking-tight ${color}`}>{value}</p>
        </div>
    );
};

export default StatsCard;
